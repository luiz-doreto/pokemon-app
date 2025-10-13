import { LinearGradient, LinearGradientProps } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { ViewStyle } from 'react-native';

const GradientView = ({
  colors,
  children,
  style,
}: {
  colors: LinearGradientProps['colors'];
  children: ReactNode;
  style?: ViewStyle;
}) => {
  return (
    <LinearGradient colors={colors} style={style}>
      {children}
    </LinearGradient>
  );
};

export default GradientView;
