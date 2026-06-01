import Particles from '../../components/Particles';
import { TextHoverEffect } from '../../components/TextHoverEffect';

const Home = () => {
    return (
        <div className="relative w-full min-h-screen bg-[#1f1f1f] overflow-hidden flex items-center justify-center">
            {/* Background Particles */}
            <div className="absolute inset-0 z-0">
                <Particles
                    particleColors={['#ffffff', '#e0f2fe', '#bae6fd', '#f0f9ff', '#d1edff']}
                    particleCount={250}
                    particleSpread={12}
                    speed={0.1}
                    particleBaseSize={220}
                    moveParticlesOnHover={true}
                    particleHoverFactor={1.5}
                    alphaParticles={true}
                    disableRotation={false}
                    className="opacity-90"
                />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto">
                <div className="h-[20rem] md:h-[30rem] flex items-center justify-center">
                    <TextHoverEffect text="Camay!" />
                </div>
            </div>

            {/* Subtle Gradient Overlays for Depth */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1f1f1f] to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#1f1f1f] to-transparent pointer-events-none" />
        </div>
    );
};

export default Home;
