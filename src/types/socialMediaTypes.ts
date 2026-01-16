export interface Root {
  success: boolean;
  message: string;
  data: Daum[];
}

export interface Daum {
  platform: string;
  url: string;
  username: string;
  desktopIcon: DesktopIcon;
  mobileIcon?: MobileIcon;
}

export interface MobileIcon {
  _id: string;
  filename: string;
  cloudinaryPublicId: string;
  iconType: string;
  url: string;
  alt: string;
  altAr: string;
  category: string;
}

export interface DesktopIcon {
  _id: string;
  filename: string;
  cloudinaryPublicId: string;
  iconType: string;
  url: string;
  alt: string;
  altAr: string;
  category: string;
}
