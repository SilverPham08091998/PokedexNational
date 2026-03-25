import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from './AppText';
import AppButton from './AppButton';

// ─── Header props ──────────────────────────────────────
interface DefaultHeaderProps {
  /** Title displayed in the center of the header */
  headerTitle?: string;
  /** Called when the back button is pressed. Defaults to navigation.goBack() */
  onBackPress?: () => void;
  /** Right-side element to render (e.g. action button) */
  headerRight?: React.ReactNode;
  /** Tint color for back arrow and title text */
  headerTintColor?: string;
}

// ─── Footer props ──────────────────────────────────────
interface DefaultFooterProps {
  /** Button title */
  footerButtonTitle?: string;
  /** Called when the footer button is pressed */
  onFooterButtonPress?: () => void;
  /** Footer button disabled state */
  footerButtonDisabled?: boolean;
  /** Footer button loading state */
  footerButtonLoading?: boolean;
}

interface ScreenContainerProps extends DefaultHeaderProps, DefaultFooterProps {
  children: React.ReactNode;
  /**
   * Show default header (back + title + spacer).
   * If `true`, renders the built-in header using `headerTitle` / `onBackPress` / `headerRight`.
   * Defaults to `false` (no header).
   */
  isHeader?: boolean;
  /**
   * Fully custom header renderer. Receives safe-area top inset.
   * When provided, overrides `isHeader` and the legacy `header` prop.
   * The returned node is placed ABOVE the scrollable content (never scrolls).
   */
  renderHeader?: (topInset: number) => React.ReactNode;
  /**
   * Show default footer (primary button).
   * If `true`, renders the built-in footer using `footerButtonTitle` / `onFooterButtonPress` etc.
   * If a ReactNode is provided, renders that custom node instead.
   * Defaults to `false` (no footer).
   */
  isFooter?: boolean;
  /**
   * @deprecated Use `isHeader` instead. Still works for backward-compat.
   * Custom header slot — rendered above content.
   */
  header?: React.ReactNode;
  /**
   * @deprecated Use `isFooter` instead. Still works for backward-compat.
   * Custom footer slot — rendered below content, always at bottom.
   */
  footer?: React.ReactNode;
  /** Background color, defaults to Colors.background */
  backgroundColor?: string;
  /** Apply safe-area padding on top, default true */
  safeTop?: boolean;
  /** Apply safe-area padding on bottom, default true */
  safeBottom?: boolean;
  /** Wrap content in a ScrollView, default false */
  scrollable?: boolean;
  /** Handle keyboard avoidance, default false */
  keyboardAvoiding?: boolean;
  /** Custom style for the outer container */
  style?: StyleProp<ViewStyle>;
  /** Custom style for the content area */
  contentStyle?: StyleProp<ViewStyle>;
  /** StatusBar style */
  statusBarStyle?: 'light-content' | 'dark-content' | 'default';
  /** Hide status bar */
  statusBarHidden?: boolean;
}

const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  // New props
  isHeader = false,
  isFooter = false,
  renderHeader,
  headerTitle,
  onBackPress,
  headerRight,
  headerTintColor,
  footerButtonTitle,
  onFooterButtonPress,
  footerButtonDisabled = false,
  footerButtonLoading = false,
  // Legacy props (backward-compat)
  header,
  footer,
  // Layout props
  backgroundColor = Colors.background,
  safeTop = true,
  safeBottom = true,
  scrollable = false,
  keyboardAvoiding = false,
  style,
  contentStyle,
  statusBarStyle = 'dark-content',
  statusBarHidden = false,
}) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const hasCustomHeader = !!renderHeader;

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor,
    paddingTop: safeTop && !hasCustomHeader ? insets.top : 0,
    paddingBottom: safeBottom ? insets.bottom : 0,
  };

  // ─── Resolve header ──────────────────────────────────
  const resolveHeader = (): React.ReactNode | null => {
    // renderHeader takes highest priority — fully custom
    if (renderHeader) {
      return renderHeader(safeTop ? insets.top : 0);
    }

    // Legacy `header` prop
    if (header) return <View style={styles.headerZone}>{header}</View>;

    // New `isHeader` prop
    if (!isHeader) return null;

    const handleBack = onBackPress ?? (() => navigation.goBack());
    const tintColor = headerTintColor ?? Colors.textPrimary;

    return (
      <View style={styles.headerZone}>
        <View style={styles.defaultHeader}>
          <TouchableOpacity
            onPress={handleBack}
            style={styles.backButton}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="chevron-back" size={moderateScale(24)} color={tintColor} />
          </TouchableOpacity>
          <AppText variant="h3" style={styles.defaultHeaderTitle} color={tintColor}>
            {headerTitle ?? ''}
          </AppText>
          <View style={styles.headerRight}>
            {headerRight ?? <View style={styles.headerSpacer} />}
          </View>
        </View>
      </View>
    );
  };

  // ─── Resolve footer ──────────────────────────────────
  const resolveFooter = (): React.ReactNode | null => {
    // Legacy `footer` prop takes precedence if provided
    if (footer) return <View style={styles.footerZone}>{footer}</View>;

    // New `isFooter` prop
    if (!isFooter) return null;

    return (
      <View style={styles.footerZone}>
        <View style={styles.defaultFooter}>
          <AppButton
            title={footerButtonTitle ?? ''}
            onPress={onFooterButtonPress ?? (() => {})}
            variant="primary"
            size="lg"
            disabled={footerButtonDisabled}
            loading={footerButtonLoading}
          />
        </View>
      </View>
    );
  };

  // ─── Content ─────────────────────────────────────────
  const renderContent = () => {
    if (scrollable) {
      return (
        <View style={styles.contentZone}>
          <ScrollView
            style={styles.flex}
            contentContainerStyle={[styles.scrollContent, contentStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </View>
      );
    }

    return <View style={[styles.contentZone, contentStyle]}>{children}</View>;
  };

  const body = (
    <View style={[containerStyle, style]}>
      <StatusBar
        barStyle={statusBarStyle}
        hidden={statusBarHidden}
        backgroundColor={backgroundColor}
      />
      {resolveHeader()}
      {renderContent()}
      {resolveFooter()}
    </View>
  );

  if (keyboardAvoiding) {
    return (
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {body}
      </KeyboardAvoidingView>
    );
  }

  return body;
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  // ── Content ──────────────────────────────────────────
  contentZone: {
    flex: 1,
    overflow: 'hidden',
  },
  scrollContent: {
    flexGrow: 1,
  },
  // ── Header ───────────────────────────────────────────
  headerZone: {
    flexShrink: 0,
    zIndex: 10,
  },
  defaultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  backButton: {
    padding: Spacing.xs,
  },
  defaultHeaderTitle: {
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    minWidth: moderateScale(32),
    alignItems: 'flex-end',
  },
  headerSpacer: {
    width: moderateScale(32),
  },
  // ── Footer ───────────────────────────────────────────
  footerZone: {
    flexShrink: 0,
    zIndex: 10,
  },
  defaultFooter: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
});

export default React.memo(ScreenContainer);
