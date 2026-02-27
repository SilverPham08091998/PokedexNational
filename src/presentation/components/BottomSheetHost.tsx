// Presentation - BottomSheet Host
// Renders the active bottom sheet managed by BottomSheetManager.
// Place this component once at the root of the app (in App.tsx).
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import GorhomBottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { BottomSheetManager } from './BottomSheetManager';
import type { BottomSheetConfig } from './BottomSheetManager';

const BottomSheetHost: React.FC = () => {
  const bottomSheetRef = useRef<GorhomBottomSheet>(null);
  const [config, setConfig] = useState<BottomSheetConfig | null>(null);

  useEffect(() => {
    const listener = (newConfig: BottomSheetConfig | null) => {
      if (newConfig) {
        setConfig(newConfig);
        // Small delay to let state settle before expanding
        requestAnimationFrame(() => {
          bottomSheetRef.current?.snapToIndex(0);
        });
      } else {
        bottomSheetRef.current?.close();
      }
    };

    BottomSheetManager.registerListener(listener);
    return () => BottomSheetManager.unregisterListener();
  }, []);

  const handleClose = useCallback(() => {
    config?.onDismiss?.();
    BottomSheetManager.hide();
    setConfig(null);
  }, [config]);

  const handleSheetChange = useCallback(
    (index: number) => {
      if (index === -1) {
        handleClose();
      }
    },
    [handleClose],
  );

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        pressBehavior={config?.dismissOnBackdrop !== false ? 'close' : 'none'}
        opacity={0.5}
      />
    ),
    [config?.dismissOnBackdrop],
  );

  const renderHandle = useCallback(
    () =>
      config?.showHandle !== false ? (
        <View style={styles.handleArea}>
          <View style={styles.handle} />
        </View>
      ) : null,
    [config?.showHandle],
  );

  if (!config) return null;

  const snapPercent = `${Math.round((config.maxHeightRatio ?? 0.7) * 100)}%`;

  return (
    <GorhomBottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={[snapPercent]}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      handleComponent={renderHandle}
      backgroundStyle={styles.background}
      onChange={handleSheetChange}
    >
      <BottomSheetView style={styles.content}>{config.content}</BottomSheetView>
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
  content: {
    flex: 1,
  },
});

export default React.memo(BottomSheetHost);
