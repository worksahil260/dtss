import { InfinitySpin, Oval } from 'react-loader-spinner';

// Full-screen loading state, used as the Suspense fallback while a lazily
// loaded page chunk arrives.
//
// SERVER-SAFE BY DESIGN. react-loader-spinner is built on styled-components,
// which writes its CSS into document.head the moment a styled component
// renders. There is no document during build-time prerendering, so rendering
// the spinner there throws "document is not defined" and takes the whole build
// with it — and it is rendered there, because React renders a Suspense
// fallback before the real content resolves.
//
// So on the server we emit the same container with nothing inside it. That is
// not a compromise: the prerenderer waits for every Suspense boundary to
// settle, so the finished HTML contains the real page and never this fallback.
// The browser path is untouched.
const isBrowser = typeof document !== "undefined";

const LoadingSpinner = ({ size = "50", color = "#3b82f6" }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(255, 255, 255, 0.8)', // Slight overlay
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 9999 // Keeps it on top of everything
        }}>
            {isBrowser && (
                <Oval
                    visible={true}
                    height={size}
                    width={size}
                    color={color}
                    secondaryColor={`${color}33`} // Makes the track a lighter shade of the main color
                    strokeWidth={4}
                    strokeWidthSecondary={4}
                    ariaLabel="loading-spinner"
                />
            )}
        </div>
    );
};

export default LoadingSpinner;
