import { Client, Databases, ID, Query } from 'appwrite';

const APPWRITE_ENDPOINT = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ?? 'https://cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? '';
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID ?? 'protocol';

const COLLECTION_SCHEDULE = 'schedule';
const COLLECTION_DAILY_LOG = 'daily_log';
const COLLECTION_GOALS = 'goals';
const COLLECTION_RUN_RECORDS = 'run_records';

let client: Client | null = null;
let databases: Databases | null = null;

const getClient = (): Client => {
  if (!client) {
    client = new Client()
      .setEndpoint(APPWRITE_ENDPOINT)
      .setProject(APPWRITE_PROJECT_ID);
  }
  return client;
};

const getDatabases = (): Databases => {
  if (!databases) {
    databases = new Databases(getClient());
  }
  return databases;
};

export interface DailyLog {
  date: string;
  workout_completed: boolean;
  workout_sets_json: string;
  sprint_1_completed: boolean;
  sprint_1_blocks_done: number;
  sprint_2_completed: boolean;
  sprint_2_blocks_done: number;
  reading_done: boolean;
  run_time_seconds: number | null;
  sleep_time: string;
  ai_briefing_text: string;
  ai_debrief_text: string;
}

export interface Goal {
  goal_text: string;
  category: 'fitness' | 'academic' | 'life';
  created_at: string;
}

export interface RunRecord {
  date: string;
  distance: '1700m' | '5000m';
  time_seconds: number;
  pb_at_time: number;
  beat_pb: boolean;
}

export const getDailyLog = async (date: string): Promise<DailyLog | null> => {
  try {
    const db = getDatabases();
    const result = await db.listDocuments(DATABASE_ID, COLLECTION_DAILY_LOG, [
      Query.equal('date', date),
    ]);
    if (result.documents.length > 0) {
      return result.documents[0] as unknown as DailyLog;
    }
    return null;
  } catch {
    return null;
  }
};

export const createOrUpdateDailyLog = async (log: Partial<DailyLog> & { date: string }): Promise<void> => {
  try {
    const db = getDatabases();
    const existing = await getDailyLog(log.date);
    if (existing) {
      const result = await db.listDocuments(DATABASE_ID, COLLECTION_DAILY_LOG, [
        Query.equal('date', log.date),
      ]);
      if (result.documents.length > 0) {
        await db.updateDocument(DATABASE_ID, COLLECTION_DAILY_LOG, result.documents[0].$id, log);
      }
    } else {
      await db.createDocument(DATABASE_ID, COLLECTION_DAILY_LOG, ID.unique(), log);
    }
  } catch (e) {
    console.error('Appwrite createOrUpdateDailyLog error:', e);
  }
};

export const getGoals = async (): Promise<Goal[]> => {
  try {
    const db = getDatabases();
    const result = await db.listDocuments(DATABASE_ID, COLLECTION_GOALS);
    return result.documents as unknown as Goal[];
  } catch {
    return [];
  }
};

export const createGoal = async (goal: Omit<Goal, 'created_at'>): Promise<void> => {
  try {
    const db = getDatabases();
    await db.createDocument(DATABASE_ID, COLLECTION_GOALS, ID.unique(), {
      ...goal,
      created_at: new Date().toISOString(),
    });
  } catch (e) {
    console.error('Appwrite createGoal error:', e);
  }
};

export const saveRunRecord = async (record: RunRecord): Promise<void> => {
  try {
    const db = getDatabases();
    await db.createDocument(DATABASE_ID, COLLECTION_RUN_RECORDS, ID.unique(), record);
  } catch (e) {
    console.error('Appwrite saveRunRecord error:', e);
  }
};

export const getLatestRunPB = async (distance: '1700m' | '5000m'): Promise<number | null> => {
  try {
    const db = getDatabases();
    const result = await db.listDocuments(DATABASE_ID, COLLECTION_RUN_RECORDS, [
      Query.equal('distance', distance),
      Query.orderDesc('date'),
      Query.limit(1),
    ]);
    if (result.documents.length > 0) {
      const rec = result.documents[0] as unknown as RunRecord;
      return rec.beat_pb ? rec.time_seconds : rec.pb_at_time;
    }
    return null;
  } catch {
    return null;
  }
};
