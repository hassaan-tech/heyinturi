import Image from "next/image";

export default function VideoSection() {
  return (
    <section
      className="container-page py-10 sm:py-12 lg:py-16"
      aria-label="Product preview video"
    >
      <div className="relative mx-auto flex w-full justify-center">
        <div className="relative w-[260px] sm:w-[320px] lg:w-[380px]">
          {/* Video inside the iPhone screen */}
          <div className="absolute left-[3%] top-[1.2%] z-10 h-[96.5%] w-[94%] overflow-hidden rounded-[36px] bg-black sm:rounded-[40px] lg:rounded-[46px]">
            <video
              src="/assets/salon-preview-video.mp4"
              poster="/assets/salon-video-poster.png"
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            >
              Your browser does not support the video tag.
            </video>
          </div>

          {/* iPhone 16 Pro Max mockup frame */}
          <Image
            src="/assets/iphone-16-pro-max-mockup.png"
            alt="iPhone 16 Pro Max mockup showing salon product preview video"
            width={900}
            height={1800}
            className="relative z-20 h-auto w-full select-none pointer-events-none"
            priority
          />
        </div>
      </div>
    </section>
  );
}