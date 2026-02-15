import * as StyleSheet from './utils/StyleSheet';

import Breakpoints from './utils/Breakpoints';

import palettes from './themes/palettes';

export const TabViewItemStyles = theme =>
  StyleSheet.create({ 'Tab View Item': { style: { flex: 1 }, props: {} } });

export const NumberInputStyles = theme =>
  StyleSheet.create({
    'FP Number': {
      style: {
        borderColor: theme.colors.text.strong,
        borderRadius: 5,
        borderWidth: 3,
        fontFamily: 'Poppins_400Regular',
        height: 47,
        paddingBottom: 8,
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 8,
      },
      props: { placeholderTextColor: theme.colors.text.light },
    },
    'Number Input': {
      style: {
        borderBottomWidth: 1,
        borderColor: theme.colors.border.brand,
        borderLeftWidth: 1,
        borderRadius: 8,
        borderRightWidth: 1,
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 8,
      },
      props: {},
    },
  });

export const DividerStyles = theme =>
  StyleSheet.create({ Divider: { style: { height: 1 }, props: {} } });

export const ButtonStyles = theme =>
  StyleSheet.create({
    Button: {
      style: {
        backgroundColor: palettes.App.Primary,
        borderRadius: 8,
        fontFamily: 'System',
        fontWeight: '700',
        textAlign: 'center',
      },
      props: {},
    },
    CTA: {
      style: {
        backgroundColor: palettes.App.Primary,
        borderRadius: 4,
        fontFamily: 'Poppins_600SemiBold',
        margin: 12,
        marginBottom: 0,
        textAlign: 'center',
      },
      props: {},
    },
    'Cancel CTA': {
      style: {
        backgroundColor: theme.colors.background.danger,
        borderRadius: 4,
        fontFamily: 'Poppins_600SemiBold',
        margin: 0,
        marginLeft: 10,
        marginRight: 10,
        marginTop: 10,
        textAlign: 'center',
      },
      props: {},
    },
  });

export const ImageStyles = theme =>
  StyleSheet.create({
    Image: { style: { height: 100, width: 100 }, props: {} },
  });

export const TextInputStyles = theme =>
  StyleSheet.create({
    'Text Area': {
      style: {
        borderBottomWidth: 1,
        borderColor: theme.colors.border.brand,
        borderLeftWidth: 1,
        borderRadius: 8,
        borderRightWidth: 1,
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 8,
      },
      props: {},
    },
    'Text Input': {
      style: {
        borderBottomWidth: 1,
        borderColor: theme.colors.border.brand,
        borderLeftWidth: 1,
        borderRadius: 8,
        borderRightWidth: 1,
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 8,
      },
      props: {},
    },
    form_Inputs: {
      style: {
        borderBottomWidth: 1,
        borderColor: theme.colors.text.light,
        borderLeftWidth: 1,
        borderRadius: 5,
        borderRightWidth: 1,
        borderTopWidth: 1,
        fontFamily: 'Poppins_400Regular',
        height: 42,
        marginTop: 10,
        paddingBottom: 8,
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 8,
      },
      props: {},
    },
    'fp input style': {
      style: {
        borderBottomWidth: 3,
        borderColor: theme.colors.text.strong,
        borderLeftWidth: 3,
        borderRadius: 8,
        borderRightWidth: 3,
        borderTopWidth: 3,
        borderWidth: 2,
        height: 47,
        marginTop: 25,
        paddingBottom: 8,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 8,
      },
      props: { placeholderTextColor: theme.colors.text.light },
    },
  });

export const TextStyles = theme =>
  StyleSheet.create({
    Internal_Screen_Headings: {
      style: {
        color: palettes.App['Custom Color'],
        flex: 1,
        fontFamily: 'Sansita_400Regular',
        fontSize: 21,
        textAlign: 'center',
      },
      props: {},
    },
    Onboarding_Screen_Headers: {
      style: {
        fontFamily: 'Poppins_600SemiBold',
        fontSize: 27,
        textAlign: 'center',
      },
      props: {},
    },
    Tab_Menu: {
      style: {
        color: theme.colors.text.light,
        fontFamily: 'Poppins_400Regular',
        fontSize: 12,
      },
      props: {},
    },
    Text: { style: { fontFamily: 'Poppins_400Regular' }, props: {} },
    form_Labels: { style: { fontFamily: 'Poppins_300Light' }, props: {} },
  });

export const ViewStyles = theme =>
  StyleSheet.create({
    'Custom Modal': {
      style: {
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        bottom: 0,
        flex: 1,
        height: '100%',
        justifyContent: 'center',
        left: 0,
        position: 'absolute',
        right: 0,
        top: 0,
        width: '100%',
        zIndex: 10,
      },
      props: {},
    },
    Form_Field_View: {
      style: { marginTop: 10, padding: 10, paddingLeft: 0, paddingRight: 0 },
      props: {},
    },
    'Item wrapper': {
      style: { alignItems: 'center', flexDirection: 'row', padding: 8 },
      props: {},
    },
    'Modal Container': {
      style: {
        backgroundColor: palettes.Brand.Surface,
        flex: 1,
        width: '100%',
      },
      props: {},
    },
    'sig wrapper': {
      style: {
        alignItems: 'center',
        borderStyle: 'dashed',
        borderWidth: 1,
        justifyContent: 'center',
        padding: 8,
      },
      props: {},
    },
  });

export const MapViewStyles = theme =>
  StyleSheet.create({
    'Map View': {
      style: { flex: 1, height: '100%', width: '100%' },
      props: {},
    },
  });

export const ImageBackgroundStyles = theme =>
  StyleSheet.create({ 'Image Background': { style: { flex: 1 }, props: {} } });

export const FetchStyles = theme =>
  StyleSheet.create({ Fetch: { style: { minHeight: 40 }, props: {} } });

export const WebViewStyles = theme =>
  StyleSheet.create({ 'Web View': { style: { flex: 1 }, props: {} } });

export const CheckboxRowStyles = theme =>
  StyleSheet.create({
    'Checkbox Row': { style: { minHeight: 50 }, props: {} },
  });

export const SurfaceStyles = theme =>
  StyleSheet.create({
    'List Item Contiainer': {
      style: { borderRadius: 8, margin: 6, minHeight: 40 },
      props: {},
    },
    Surface: { style: { minHeight: 40 }, props: {} },
  });

export const LinkStyles = theme =>
  StyleSheet.create({
    Link: { style: { color: theme.colors.branding.primary }, props: {} },
  });

export const SwiperStyles = theme =>
  StyleSheet.create({
    Swiper: { style: { height: 300, width: '100%' }, props: {} },
  });

export const ActivityIndicatorStyles = theme =>
  StyleSheet.create({
    'Activity Indicator': { style: { height: 36, width: 36 }, props: {} },
  });

export const BottomSheetStyles = theme =>
  StyleSheet.create({
    'Bottom Sheet': {
      style: {
        paddingBottom: 10,
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 10,
      },
      props: {},
    },
  });

export const BlurViewStyles = theme =>
  StyleSheet.create({
    'Blur View': {
      style: { flexBasis: 0, flexGrow: 1, flexShrink: 1 },
      props: {},
    },
  });

export const VideoPlayerStyles = theme =>
  StyleSheet.create({ Video: { style: { height: 215 }, props: {} } });

export const LinearGradientStyles = theme =>
  StyleSheet.create({ 'Linear Gradient': { style: { flex: 1 }, props: {} } });

export const YoutubePlayerStyles = theme =>
  StyleSheet.create({
    'Youtube Player': { style: { height: 250 }, props: {} },
  });

export const AudioPlayerStyles = theme =>
  StyleSheet.create({
    'Audio Player': {
      style: {
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        padding: 8,
      },
      props: {},
    },
  });

export const CircleStyles = theme =>
  StyleSheet.create({
    Circle: {
      style: {
        alignItems: 'center',
        backgroundColor: palettes.App.Primary,
        justifyContent: 'center',
      },
      props: {},
    },
  });
