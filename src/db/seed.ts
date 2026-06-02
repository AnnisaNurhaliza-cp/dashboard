import { classPrograms, schedules } from "@/db/schema";

export const seedPrograms: Array<typeof classPrograms.$inferInsert> = [
  {
    id: "l1",
    name: "Beginner Kids",
    level: 1,
    category: "kids",
    focusArea: "Vocabulary dasar, fun learning",
    price: 500000,
    mode: "offline"
  },
  {
    id: "l2",
    name: "Elementary Kids",
    level: 2,
    category: "kids",
    focusArea: "Speaking dasar dan listening",
    price: 550000,
    mode: "offline"
  },
  {
    id: "l3",
    name: "Intermediate Kids",
    level: 3,
    category: "kids",
    focusArea: "Reading dan writing dasar",
    price: 600000,
    mode: "hybrid"
  },
  {
    id: "l4",
    name: "Beginner Adult",
    level: 4,
    category: "adult",
    focusArea: "Grammar dasar dan vocabulary",
    price: 600000,
    mode: "online"
  },
  {
    id: "l5",
    name: "Intermediate Adult",
    level: 5,
    category: "adult",
    focusArea: "Speaking dan TOEFL basic",
    price: 700000,
    mode: "hybrid"
  },
  {
    id: "l6",
    name: "Advanced Adult",
    level: 6,
    category: "adult",
    focusArea: "Conversation fluency dan TOEFL",
    price: 800000,
    mode: "offline"
  }
];

export const seedSchedules: Array<typeof schedules.$inferInsert> = [
  {
    id: "s1",
    classProgramId: "l1",
    dayOfWeek: "Senin & Rabu",
    startTime: "08:00",
    endTime: "09:30",
    mode: "offline"
  },
  {
    id: "s2",
    classProgramId: "l2",
    dayOfWeek: "Senin & Rabu",
    startTime: "10:00",
    endTime: "11:30",
    mode: "offline"
  },
  {
    id: "s3",
    classProgramId: "l3",
    dayOfWeek: "Selasa & Kamis",
    startTime: "14:00",
    endTime: "15:30",
    mode: "hybrid"
  },
  {
    id: "s4",
    classProgramId: "l4",
    dayOfWeek: "Selasa & Kamis",
    startTime: "16:00",
    endTime: "17:30",
    mode: "online"
  },
  {
    id: "s5",
    classProgramId: "l5",
    dayOfWeek: "Sabtu",
    startTime: "09:00",
    endTime: "11:00",
    mode: "offline"
  },
  {
    id: "s6",
    classProgramId: "l6",
    dayOfWeek: "Sabtu",
    startTime: "13:00",
    endTime: "15:00",
    mode: "hybrid"
  }
];
