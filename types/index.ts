/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Link {
  id: number;
  code: string;
  originalUrl: string;
  clicks: number;
  createdAt: Date;
  lastClicked: Date | null;
}

export interface CreateLinkRequest {
  url: string;
  customCode?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
