import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { locationService } from '@services/LocationService';
import { Location, LocationPermissions } from '../../types/location';

export interface LocationState {
  currentLocation: Location | null;
  trackingHistory: Location[];
  isTracking: boolean;
  loading: boolean;
  error: string | null;
  permissions: LocationPermissions;
}

const initialState: LocationState = {
  currentLocation: null,
  trackingHistory: [],
  isTracking: false,
  loading: false,
  error: null,
  permissions: {
    location: false,
    backgroundLocation: false,
  },
};

export const getCurrentLocation = createAsyncThunk(
  'location/getCurrent',
  async (_, { rejectWithValue }) => {
    try {
      const location = await locationService.getCurrentLocation();
      return location;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const startLocationTracking = createAsyncThunk(
  'location/startTracking',
  async (callback: (location: Location) => void, { rejectWithValue }) => {
    try {
      await locationService.startTracking(callback);
      return null;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const stopLocationTracking = createAsyncThunk(
  'location/stopTracking',
  async (_, { rejectWithValue }) => {
    try {
      await locationService.stopTracking();
      return null;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const checkLocationPermissions = createAsyncThunk(
  'location/checkPermissions',
  async (_, { rejectWithValue }) => {
    try {
      const permissions = await locationService.checkPermissions();
      return permissions;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    updateLocation: (state, action: PayloadAction<Location>) => {
      state.currentLocation = action.payload;
      if (state.isTracking) {
        state.trackingHistory.push(action.payload);
        // Keep only last 1000 locations to prevent memory issues
        if (state.trackingHistory.length > 1000) {
          state.trackingHistory = state.trackingHistory.slice(-1000);
        }
      }
    },
    clearTrackingHistory: (state) => {
      state.trackingHistory = [];
    },
    setTrackingStatus: (state, action: PayloadAction<boolean>) => {
      state.isTracking = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCurrentLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.currentLocation = action.payload;
      })
      .addCase(getCurrentLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(startLocationTracking.fulfilled, (state) => {
        state.isTracking = true;
      })
      .addCase(stopLocationTracking.fulfilled, (state) => {
        state.isTracking = false;
      })
      .addCase(checkLocationPermissions.fulfilled, (state, action) => {
        state.permissions = action.payload;
      });
  },
});

export const { updateLocation, clearTrackingHistory, setTrackingStatus, clearError } = locationSlice.actions;
export default locationSlice.reducer;
