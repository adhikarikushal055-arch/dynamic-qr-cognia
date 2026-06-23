import { useEffect, useRef } from "react";
import QRCode from "qrcode";
import type { QRDesign } from "../store/qrStore";

interface Props {
  value: string;
  design: QRDesign;
  size?: number;
}

export default function QRCanvas({ value, design, size = 200 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, value || "https://qrgen.app", {
      width: size,
      margin: 2,
      color: {
        dark: design.fgColor,
        light: design.bgColor,
      },
    });
  }, [value, design, size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{ borderRadius: design.cornerStyle === "rounded" ? 12 : 0 }}
    />
  );
}
