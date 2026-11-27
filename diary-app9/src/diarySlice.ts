import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import {
  getDiaries,
  createDiary,
  updateDiary,
  deleteDiary,
  Diary,
} from "./api";

type DiaryState = {
  entries: Diary[];
  loading: boolean;
  error: string | null;
};

const initialState: DiaryState = {
  entries: [],
  loading: false,
  error: null,
};

// Mengambil semua diary
export const fetchDiaries = createAsyncThunk(
  "diary/fetch",
  async () => {
    return await getDiaries();
  }
);

// Menambah diary
export const addDiary = createAsyncThunk(
  "diary/add",
  async (data: Omit<Diary, "id">) => {
    return await createDiary(data);
  }
);

// Mengubah diary
export const editDiary = createAsyncThunk(
  "diary/edit",
  async ({
    id,
    data,
  }: {
    id: number;
    data: Omit<Diary, "id">;
  }) => {
    return await updateDiary(id, data);
  }
);

// Menghapus diary
export const removeDiary = createAsyncThunk(
  "diary/remove",
  async (id: number) => {
    await deleteDiary(id);
    return id;
  }
);

const diarySlice = createSlice({
  name: "diary",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchDiaries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDiaries.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchDiaries.rejected, (state) => {
        state.loading = false;
        state.error = "Gagal mengambil data";
      })

      // Add
      .addCase(addDiary.fulfilled, (state, action) => {
        state.entries.unshift(action.payload);
      })

      // Edit
      .addCase(editDiary.fulfilled, (state, action) => {
        const index = state.entries.findIndex(
          (item) => item.id === action.payload.id
        );

        if (index !== -1) {
          state.entries[index] = action.payload;
        }
      })

      // Delete
      .addCase(removeDiary.fulfilled, (state, action) => {
        state.entries = state.entries.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export default diarySlice.reducer;
