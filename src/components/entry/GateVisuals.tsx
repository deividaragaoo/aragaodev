import Image from "next/image";

/** Notebook premium em perspectiva exibindo o sistema administrativo AragãoDev. */
export function LaptopMockup() {
  return (
    <div aria-hidden="true" className="eg-laptop">
      <div className="eg-laptop-inner">
        <div className="eg-screen">
          <div className="eg-screen-img">
            <Image
              src="/entry/admin-dashboard.webp"
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover object-left-top"
            />
          </div>
          <div className="eg-screen-glare" />
        </div>
        <div className="eg-deck" />
      </div>
      <div className="eg-pedestal" />
    </div>
  );
}

/** Balão de conversa 3D (vidro e metal) sobre base luminosa. `adornment` recebe detalhes sazonais. */
export function ChatMockup({ adornment }: { adornment?: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="eg-chat">
      <Image
        src="/entry/chat-3d.svg"
        alt=""
        width={460}
        height={420}
        unoptimized
        className="eg-chat-art h-auto w-full"
      />
      {adornment}
    </div>
  );
}
