// ITIHASA QUEST — Official Google OAuth Authentication Service
// Utilizes Google Identity Services (GIS) SDK
// Manages Google sign-in, credential token decoding, and profile retrieval

export interface GoogleUserProfile {
  googleId: string;
  name: string;
  email: string;
  picture?: string;
  givenName?: string;
  familyName?: string;
}

const STORAGE_GOOGLE_USER = 'itihasa_google_user_v1';

class GoogleAuthService {
  private clientId: string =
    (import.meta.env.VITE_GOOGLE_CLIENT_ID as string) ||
    '1083471485923-itihasa-quest.apps.googleusercontent.com';

  private isGsiLoaded(): boolean {
    return typeof window !== 'undefined' && Boolean((window as any).google?.accounts?.id);
  }

  /**
   * Decode standard Google JWT credential token without external libraries
   */
  public decodeCredential(credential: string): GoogleUserProfile | null {
    try {
      const parts = credential.split('.');
      if (parts.length < 2) return null;
      const base64Url = parts[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const data = JSON.parse(jsonPayload);
      return {
        googleId: data.sub,
        name: data.name || data.given_name || 'Noble Seeker',
        email: data.email,
        picture: data.picture,
        givenName: data.given_name,
        familyName: data.family_name
      };
    } catch (e) {
      console.error('[GoogleAuth] Failed to decode credential token:', e);
      return null;
    }
  }

  /**
   * Initialize Google Identity Services
   */
  public initializeGsi(
    onSuccess: (profile: GoogleUserProfile) => void,
    onError?: (error: any) => void
  ): boolean {
    if (!this.isGsiLoaded()) return false;

    try {
      (window as any).google.accounts.id.initialize({
        client_id: this.clientId,
        callback: (response: any) => {
          if (response.credential) {
            const profile = this.decodeCredential(response.credential);
            if (profile) {
              this.saveProfile(profile);
              onSuccess(profile);
            } else if (onError) {
              onError(new Error('Failed to parse Google profile credentials'));
            }
          } else if (onError) {
            onError(new Error('No credentials returned from Google sign-in'));
          }
        },
        auto_select: false,
        cancel_on_tap_outside: true
      });
      return true;
    } catch (err) {
      console.warn('[GoogleAuth] GIS initialization failed:', err);
      if (onError) onError(err);
      return false;
    }
  }

  /**
   * Render official Google button into a container element
   */
  public renderGoogleButton(
    container: HTMLElement,
    options: { theme?: 'outline' | 'filled_blue' | 'filled_black'; size?: 'large' | 'medium' } = {}
  ): boolean {
    if (!this.isGsiLoaded()) return false;
    try {
      (window as any).google.accounts.id.renderButton(container, {
        type: 'standard',
        shape: 'pill',
        theme: options.theme || 'filled_black',
        text: 'continue_with',
        size: options.size || 'large',
        logo_alignment: 'left',
        width: 320
      });
      return true;
    } catch (e) {
      console.warn('[GoogleAuth] Failed to render Google button:', e);
      return false;
    }
  }

  /**
   * Prompt Google One Tap / Sign-In popup
   */
  public promptLogin(): void {
    if (this.isGsiLoaded()) {
      try {
        (window as any).google.accounts.id.prompt();
      } catch (e) {
        console.warn('[GoogleAuth] Prompt error:', e);
      }
    }
  }

  public saveProfile(profile: GoogleUserProfile): void {
    try {
      localStorage.setItem(STORAGE_GOOGLE_USER, JSON.stringify(profile));
    } catch (e) {
      // ignore
    }
  }

  public getSavedProfile(): GoogleUserProfile | null {
    try {
      const raw = localStorage.getItem(STORAGE_GOOGLE_USER);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // ignore
    }
    return null;
  }

  public signOut(): void {
    try {
      localStorage.removeItem(STORAGE_GOOGLE_USER);
      if (this.isGsiLoaded()) {
        (window as any).google.accounts.id.disableAutoSelect();
      }
    } catch (e) {
      // ignore
    }
  }

  public getClientId(): string {
    return this.clientId;
  }
}

export const googleAuthService = new GoogleAuthService();
