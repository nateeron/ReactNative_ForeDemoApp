import apiService from './ApiService';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
  preferences: {
    notifications: boolean;
    locationSharing: boolean;
    theme: 'light' | 'dark';
  };
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileData {
  name?: string;
  phone?: string;
  avatar?: string;
  preferences?: Partial<UserProfile['preferences']>;
}

class UserService {
  async getProfile(): Promise<UserProfile> {
    const response = await apiService.get<UserProfile>('/user/profile');
    return response.data;
  }

  async updateProfile(profileData: UpdateProfileData): Promise<UserProfile> {
    const response = await apiService.put<UserProfile>('/user/profile', profileData);
    return response.data;
  }

  async uploadAvatar(imageFile: any): Promise<{ avatarUrl: string }> {
    const formData = new FormData();
    formData.append('avatar', imageFile);

    const response = await apiService.upload<{ avatarUrl: string }>('/user/avatar', formData);
    return response.data;
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await apiService.post('/user/change-password', {
      currentPassword,
      newPassword,
    });
  }

  async deleteAccount(password: string): Promise<void> {
    await apiService.post('/user/delete-account', { password });
  }

  async getNotifications(): Promise<any[]> {
    const response = await apiService.get<any[]>('/user/notifications');
    return response.data;
  }

  async markNotificationAsRead(notificationId: string): Promise<void> {
    await apiService.post(`/user/notifications/${notificationId}/read`);
  }

  async updatePreferences(preferences: Partial<UserProfile['preferences']>): Promise<UserProfile> {
    const response = await apiService.patch<UserProfile>('/user/preferences', preferences);
    return response.data;
  }

  async getActivityHistory(): Promise<any[]> {
    const response = await apiService.get<any[]>('/user/activity');
    return response.data;
  }

  async exportData(): Promise<Blob> {
    return await apiService.download('/user/export-data');
  }

  async getPrivacySettings(): Promise<any> {
    const response = await apiService.get<any>('/user/privacy-settings');
    return response.data;
  }

  async updatePrivacySettings(settings: any): Promise<any> {
    const response = await apiService.put<any>('/user/privacy-settings', settings);
    return response.data;
  }
}

export const userService = new UserService();
export default userService;
