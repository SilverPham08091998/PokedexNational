// Presentation - BottomSheet Wrapper (powered by @gorhom/bottom-sheet + Reanimated)
import React, { useCallback, useMemo, useRef, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import GorhomBottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Snap points as percentage strings. Default ['70%'] */
  snapPoints?: (string | number)[];
  /** Enable dynamic sizing instead of snap points */
  enableDynamicSizing?: boolean;
  /** Dismiss when tapping backdrop. Default true */
  dismissOnBackdrop?: boolean;
  /** Enable pan-down-to-close. Default true */
  enablePanDownToClose?: boolean;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  children,
  snapPoints: snapPointsProp,
  enableDynamicSizing = false,
  dismissOnBackdrop = true,
  enablePanDownToClose = true,
}) => {
  const bottomSheetRef = useRef<GorhomBottomSheet>(null);

  const snapPoints = useMemo(() => snapPointsProp ?? ['70%'], [snapPointsProp]);

  // Control visibility
  useEffect(() => {
    if (visible) {
      bottomSheetRef.current?.snapToIndex(0);
    } else {
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  // Backdrop with tap-to-dismiss
  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        pressBehavior={dismissOnBackdrop ? 'close' : 'none'}
        opacity={0.5}
      />
    ),
    [dismissOnBackdrop],
  );

  // Handle indicator
  const renderHandle = useCallback(
    () => (
      <View style={styles.handleArea}>
        <View style={styles.handle} />
      </View>
    ),
    [],
  );

  const handleSheetChange = useCallback(
    (index: number) => {
      if (index === -1) {
        onClose();
      }
    },
    [onClose],
  );

  if (!visible) return null;

  return (
    <GorhomBottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={enableDynamicSizing ? undefined : snapPoints}
      enableDynamicSizing={enableDynamicSizing}
      enablePanDownToClose={enablePanDownToClose}
      backdropComponent={renderBackdrop}
      handleComponent={renderHandle}
      backgroundStyle={styles.background}
      onChange={handleSheetChange}
      animateOnMount
    >
      <BottomSheetView style={styles.contentContainer}>{children}</BottomSheetView>
    </GorhomBottomSheet>
  );
};

const styles = StyleSheet.create({
  background: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
  },
  handleArea: {
    alignItems: 'center',
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  handle: {
    width: moderateScale(40),
    height: moderateScale(4),
    borderRadius: moderateScale(2),
    backgroundColor: Colors.lightGray,
  },
  contentContainer: {
    flex: 1,
  },
});

export default React.memo(BottomSheet);
