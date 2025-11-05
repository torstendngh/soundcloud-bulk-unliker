export interface SoundCloudUser {
    id: number;
    username: string;
    avatar_url: string;
    permalink_url: string;
}

export interface Track {
    id: number;
    title: string;
    artist: string;
    artwork_url: string | null;
    permalink_url: string;
    duration: number;
    created_at: string;
}

export interface SoundCloudToken {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    scope: string;
    token_type: string;
}