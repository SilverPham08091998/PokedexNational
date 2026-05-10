// Minimal react-native mock for pure logic tests (no component rendering)
const Dimensions = {
  get: jest.fn().mockReturnValue({ width: 375, height: 812 }),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
};

const PixelRatio = {
  roundToNearestPixel: jest.fn((n: number) => Math.round(n)),
  get: jest.fn().mockReturnValue(2),
};

const Platform = {
  OS: 'ios',
  select: jest.fn((obj: any) => obj.ios ?? obj.default),
};

const StyleSheet = {
  create: jest.fn((s: any) => s),
  hairlineWidth: 0.5,
  flatten: jest.fn((s: any) => s),
};

module.exports = {
  Dimensions,
  PixelRatio,
  Platform,
  StyleSheet,
  View: 'View',
  Text: 'Text',
  Image: 'Image',
  Pressable: 'Pressable',
  TouchableOpacity: 'TouchableOpacity',
  FlatList: 'FlatList',
  ScrollView: 'ScrollView',
  ActivityIndicator: 'ActivityIndicator',
  Switch: 'Switch',
};
