import { ReactNode } from 'react';
interface GradientBottomWrapperProps {
  children: ReactNode;
  showTopBubbles?: boolean;
}
const GradientBottomWrapper = ({
  children,
  showTopBubbles = false
}: GradientBottomWrapperProps) => {
  return <div className="relative overflow-hidden">
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>;
};
export default GradientBottomWrapper;