import { Component } from '@/components/ui/etheral-shadow';

const DemoOne = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Component
        color="rgba(128, 128, 128, 1)"
        animation={{ scale: 100, speed: 90 }}
        noise={{ opacity: 1, scale: 1.2 }}
        sizing="fill"
      >
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
          <h1 className="relative z-20 text-center text-6xl font-bold text-white md:text-7xl lg:text-8xl">
            Etheral Shadows
          </h1>
        </div>
      </Component>
    </div>
  );
};

export { DemoOne };
