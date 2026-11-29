/**
 * Ícones Iconsax — o mesmo conjunto usado na app Lecy Pay (Flutter: iconsax_flutter,
 * variantes lineares "_copy"). Pacote web: iconsax-reactjs (MIT).
 *
 * Cada ícone é exportado com o nome que o site já usava, para que os componentes
 * só troquem a origem do import. O tamanho vem do `className` (ex.: "size-4") e a cor
 * herda o texto (`currentColor`).
 */
import type { ComponentType, SVGAttributes } from "react";
import * as Iconsax from "iconsax-reactjs";

type IconsaxProps = SVGAttributes<SVGElement> & {
  variant?: "Linear" | "Outline" | "Broken" | "Bold" | "Bulk" | "TwoTone";
  color?: string;
  size?: string | number;
};

export type AppIconProps = {
  className?: string;
  /** Aceite por compatibilidade; o traço Iconsax é fixo (1,5). */
  strokeWidth?: number;
  "aria-hidden"?: boolean | "true" | "false";
  variant?: IconsaxProps["variant"];
};

export type AppIcon = ComponentType<AppIconProps>;

function make(Cmp: ComponentType<IconsaxProps>, name: string): AppIcon {
  function IconsaxIcon({ className, variant = "Linear", "aria-hidden": ariaHidden = true }: AppIconProps) {
    return <Cmp variant={variant} color="currentColor" size="1em" className={className} aria-hidden={ariaHidden} focusable="false" />;
  }
  IconsaxIcon.displayName = `Iconsax(${name})`;
  return IconsaxIcon;
}

/* ---- navegação e ações ---- */
export const ArrowRight = make(Iconsax.ArrowRight3, "ArrowRight3");
export const ArrowLeft = make(Iconsax.ArrowLeft, "ArrowLeft");
export const ArrowUpRight = make(Iconsax.ArrowUp3, "ArrowUp3");
export const ArrowDownRight = make(Iconsax.MoneySend, "MoneySend");
export const ChevronDown = make(Iconsax.ArrowDown2, "ArrowDown2");
export const ChevronRight = make(Iconsax.ArrowRight2, "ArrowRight2");
export const ChevronLeft = make(Iconsax.ArrowLeft2, "ArrowLeft2");
export const Menu = make(Iconsax.HamburgerMenu, "HamburgerMenu");
export const X = make(Iconsax.CloseCircle, "CloseCircle");
export const Copy = make(Iconsax.Copy, "Copy");
export const Check = make(Iconsax.TickCircle, "TickCircle");
export const RotateCcw = make(Iconsax.RotateLeft, "RotateLeft");
export const Loader2 = make(Iconsax.Refresh, "Refresh");
export const LayoutGrid = make(Iconsax.Category, "Category");

/* ---- contactos ---- */
export const Mail = make(Iconsax.Sms, "Sms");
export const Phone = make(Iconsax.Call, "Call");
export const MessageCircle = make(Iconsax.Whatsapp, "Whatsapp");
export const MapPin = make(Iconsax.Location, "Location");
export const Globe = make(Iconsax.Global, "Global");

/* ---- pagamentos ---- */
export const Bell = make(Iconsax.Notification, "Notification");
export const Lock = make(Iconsax.Lock1, "Lock1");
export const Smartphone = make(Iconsax.Mobile, "Mobile");
export const QrCode = make(Iconsax.ScanBarcode, "ScanBarcode");
export const CreditCard = make(Iconsax.Card, "Card");
export const Building2 = make(Iconsax.Bank, "Bank");
export const Bank = make(Iconsax.Bank, "Bank");
export const Hash = make(Iconsax.Hashtag, "Hashtag");
export const Zap = make(Iconsax.Flash, "Flash");
export const Receipt = make(Iconsax.Receipt2, "Receipt2");
export const Clock = make(Iconsax.Clock, "Clock");

/* ---- secção da dor ---- */
export const Ban = make(Iconsax.Forbidden2, "Forbidden2");
export const ShieldAlert = make(Iconsax.ShieldCross, "ShieldCross");
export const Hourglass = make(Iconsax.Timer1, "Timer1");

/* ---- mapa de ícones de conteúdo (icons.tsx) ---- */
export const Wallet = make(Iconsax.Wallet, "Wallet");
export const MoneyRecive = make(Iconsax.MoneyRecive, "MoneyRecive");
export const ArrowSwapHorizontal = make(Iconsax.ArrowSwapHorizontal, "ArrowSwapHorizontal");
export const Shop = make(Iconsax.Shop, "Shop");
export const Teacher = make(Iconsax.Teacher, "Teacher");
export const Building = make(Iconsax.Building, "Building");
export const Weight = make(Iconsax.Weight, "Weight");
export const Health = make(Iconsax.Health, "Health");
export const Box = make(Iconsax.Box, "Box");
export const Box1 = make(Iconsax.Box1, "Box1");
export const Repeat = make(Iconsax.Repeat, "Repeat");
export const Truck = make(Iconsax.Truck, "Truck");
export const Briefcase = make(Iconsax.Briefcase, "Briefcase");
export const ShieldTick = make(Iconsax.ShieldTick, "ShieldTick");
export const Award = make(Iconsax.Award, "Award");
export const Gift = make(Iconsax.Gift, "Gift");
export const Hierarchy = make(Iconsax.Hierarchy, "Hierarchy");
export const FingerScan = make(Iconsax.FingerScan, "FingerScan");
export const DocumentText = make(Iconsax.DocumentText, "DocumentText");
