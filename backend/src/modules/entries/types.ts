import type { FastifyRequest } from "fastify";

export type CreateDailyCheckInInput = {
  userId: number;
  isHealthy: boolean;
  sleepQuality: number;
  hasExercised: boolean;
  moodLevel: number;
  checkInDate?: string;
};

export type DailyCheckIn = {
  id: number;
  userId: number;
  isHealthy: boolean;
  sleepQuality: number;
  hasExercised: boolean;
  moodLevel: number;
  checkInDate: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateDailyCheckInRequest = FastifyRequest<{
  Params: {
    userId: string;
  };
  Body: {
    isHealthy: boolean;
    sleepQuality: number;
    hasExercised: boolean;
    moodLevel: number;
    checkInDate?: string;
  };
}>;

export type DailyCheckInRow = {
  id: number;
  user_id: number;
  is_healthy: boolean;
  sleep_quality: number;
  has_exercised: boolean;
  mood_level: number;
  check_in_date: string;
  created_at: string;
  updated_at: string;
};
