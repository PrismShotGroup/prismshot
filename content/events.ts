import type { Locale } from "@/lib/i18n";

import { photoAssets } from "./photo-assets";
import type { LocalizedText, PhotoContent } from "./types";

export type EventKind = "gather" | "partner" | "class";

export interface CalendarMonth {
    year: number;
    month: number;
}

export interface CalendarEvent {
    id: string;
    date: string;
    kind: EventKind;
    typeLabel: LocalizedText;
    title: LocalizedText;
    time: string;
    note: LocalizedText;
}

export interface ActivityContent {
    id: string;
    name: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
    meta: LocalizedText[];
    photos: PhotoContent[];
}

export const configuredEventMonths: readonly CalendarMonth[] = Array.from(
    { length: 12 },
    (_, index) => ({ year: 2027, month: index + 1 }),
);

const weeklyRotation = [
    {
        kind: "partner" as const,
        typeLabel: { zh: "双人组队挑战", en: "Two-person team challenge" },
        title: { zh: "双人挑战", en: "Two-person Challenge" },
    },
    {
        kind: "gather" as const,
        typeLabel: { zh: "主题赛摄影展 + 颁奖 + 相聚一镜合照", en: "Theme exhibition + awards + group photo" },
        title: { zh: "主题赛摄影展 + 颁奖 + 相聚一镜合照", en: "Theme Exhibition + Awards + Group Photo" },
    },
    {
        kind: "class" as const,
        typeLabel: { zh: "匿名摄影交流会", en: "Anonymous Photo Exchange" },
        title: { zh: "匿名摄影交流会", en: "Anonymous Photo Exchange" },
    },
] as const;

function buildCalendarEvents(): readonly CalendarEvent[] {
    const events: CalendarEvent[] = [];
    const firstFriday = new Date(Date.UTC(2027, 0, 1));
    for (let day = new Date(firstFriday); day.getUTCFullYear() === 2027; day.setUTCDate(day.getUTCDate() + 7)) {
        const date = day.toISOString().slice(0, 10);
        const rotation = weeklyRotation[Math.floor((day.getTime() - firstFriday.getTime()) / (7 * 24 * 60 * 60 * 1000)) % weeklyRotation.length];
        const cancelled = date === "2027-01-01";
        events.push({
            id: `${rotation.kind}-${date}`,
            date,
            kind: rotation.kind,
            typeLabel: rotation.typeLabel,
            title: cancelled
                ? { zh: "双人挑战（临时取消）", en: "Two-person Challenge (Cancelled)" }
                : rotation.title,
            time: "21:30",
            note: cancelled
                ? { zh: "本场活动临时取消，后续活动按三项轮换安排。", en: "Cancelled at short notice. The three-event rotation continues with the next event." }
                : { zh: "", en: "" },
        });
    }
    return events;
}

export const calendarEvents: readonly CalendarEvent[] = buildCalendarEvents();

export const activities: readonly ActivityContent[] = [
    {
        id: "together-one-frame",
        name: { zh: "相聚一镜", en: "Together in One Frame" },
        summary: {
            zh: "围绕主题展开集体合拍，用镜头定格每一次美好同框。",
            en: "A themed group shoot that turns every shared frame into a memory.",
        },
        description: {
            zh: "活动提前一周开放合照主题征集与讨论，活动期间以摄影创作为核心，开展集体合拍活动，用镜头定格社团温暖瞬间，记录每一次美好同框。",
            en: "One week before each event, the community opens submissions and discussion for the group-photo theme. The event centres on photography and a collaborative group shoot, capturing the club's warm moments and every memorable frame we share.",
        },
        meta: [
            {
                zh: "形式 · 主题合拍 / 集体创作",
                en: "Format · Themed group creation",
            },
            { zh: "规模 · 全体成员开放", en: "Access · Open to all members" },
        ],
        photos: [
            {
                id: "event-gather-01",
                asset: photoAssets.togetherOneFrame01,
                author: "PrismShot",
                date: "2026-08-28",
            },
            {
                id: "event-gather-02",
                asset: photoAssets.togetherOneFrame02,
                author: "PrismShot",
                date: "2026-08-07",
            },
            {
                id: "event-gather-03",
                asset: photoAssets.togetherOneFrame03,
                author: "anonymous",
                date: "2026-02-27",
            },
            {
                id: "event-gather-04",
                asset: photoAssets.togetherOneFrame04,
                author: "PrismShot",
                date: "2026-06-05",
            },
        ],
    },
    {
        id: "frame-partners",
        name: { zh: "同镜搭子", en: "Frame Partners" },
        summary: {
            zh: "两人自由组队，通过盲盒卡组完成基础与进阶摄影挑战。",
            en: "Teams of two use mystery card decks to complete core and advanced photography challenges.",
        },
        description: {
            zh: "参与者可自由组队，以两人为一组参与盲盒挑战。基础卡组包含任务状态卡、镜头卡与氛围卡三类。完成基础挑战后，即可解锁进阶玩法。完成对应挑战可兑换社团定制奖品，三项进阶挑战全部完成后，还可解锁专属神秘定制奖品。",
            en: "Participants form teams of two for a mystery-card challenge. The core deck contains task-status, lens, and atmosphere cards; completing the core challenge unlocks the advanced rounds. Each completed challenge can be redeemed for a club-made prize, while completing all three advanced challenges unlocks an exclusive mystery prize.",
        },
        meta: [
            {
                zh: "基础卡组 · 任务状态卡 / 镜头卡 / 氛围卡",
                en: "Core deck · Task-status / lens / atmosphere cards",
            },
            {
                zh: "终极挑战 · 解锁四类盲盒卡组，完成创作挑战",
                en: "Ultimate challenge · Unlock four card categories and complete a creative challenge",
            },
            {
                zh: "趣味复刻 · 完成 Meme 图片复刻创作",
                en: "Meme recreation · Recreate a meme image",
            },
            {
                zh: "互拍创作 · 互相拍摄专属头像与封面作品",
                en: "Portrait swap · Create personalised profile and cover images for one another",
            },
            {
                zh: "挑战奖励 · 完成对应挑战兑换定制奖品；三项进阶全部完成解锁神秘奖品",
                en: "Challenge rewards · Redeem custom prizes; complete all three advanced challenges to unlock a mystery prize",
            },
        ],
        photos: [
            {
                id: "event-partner-01",
                asset: photoAssets.framePartners01,
                author: "~KY39~ X TsurumiUmi",
                date: "2026-07-31",
            },
            {
                id: "event-partner-02",
                asset: photoAssets.framePartners02,
                author: "樱井绮萝萝 X 小夜",
                date: "2026-08-21",
            },
            {
                id: "event-partner-03",
                asset: photoAssets.framePartners03,
                author: "Guiltfix X 小鹭",
                date: "2026-08-21",
            },
            {
                id: "event-partner-04",
                asset: photoAssets.framePartners04,
                author: "SenSundy白",
                date: "2026-08-21",
            },
        ],
    },
    {
        id: "anonymous-photo-exchange",
        name: { zh: "匿名摄影交流会", en: "Anonymous Photo Exchange" },
        summary: {
            zh: "隐去身份，分享照片，围绕作品展开轻松而真诚的摄影交流。",
            en: "Share photographs without labels and let the work lead a relaxed, honest exchange.",
        },
        description: {
            zh: "匿名摄影交流会不设讲师，也不以教学为中心。参与者可以匿名提交自己的照片和问题，现场围绕构图、光影、视角与表达展开讨论，在不预设身份的情况下彼此启发。",
            en: "This anonymous photo exchange has no instructor and is not centred on lessons. Participants can submit photographs and questions anonymously, then discuss composition, light, perspective, and expression without pre-assigned roles.",
        },
        meta: [
            {
                zh: "形式 · 匿名投稿 + 作品交流",
                en: "Format · Anonymous submissions + photo exchange",
            },
            {
                zh: "氛围 · 不看身份，只看作品",
                en: "Atmosphere · The work comes first",
            },
        ],
        photos: [
            {
                id: "event-anonymous-01",
                asset: photoAssets.anonymousPhotoExchange,
                date: "2026-08-14",
            },
        ],
    },
    {
        id: "photo-coaching-archive",
        name: { zh: "教练，我要学摄影（往期活动）", en: "Coach, Teach Me Photography (Past Activity)" },
        summary: {
            zh: "往期摄影教学活动，记录从插件入门到现场实操的学习过程。",
            en: "A past photography workshop documenting the journey from camera tools to field practice.",
        },
        description: {
            zh: "这是 PrismShot 过往举办的摄影教学活动。活动前半段通过茶话会介绍摄影插件的基础功能与使用方法，后半段带领参与者进行现场实战练习。该活动现已归档，当前周常安排已更新为匿名摄影交流会。",
            en: "This is a past PrismShot photography workshop. The first half introduced the camera plugin through a relaxed talk, followed by hands-on practice. It is now archived, while the current weekly schedule has moved to Anonymous Photo Exchange.",
        },
        meta: [
            { zh: "状态 · 往期活动", en: "Status · Past activity" },
            { zh: "形式 · 茶话会 + 实战教学", en: "Format · Talk and guided practice" },
            { zh: "内容 · 插件教学与实战", en: "Topics · Plugin instruction and hands-on practice" },
        ],
        photos: [
            { id: "event-class-01", asset: photoAssets.photoCoaching01, date: "2026-08-14" },
            { id: "event-class-02", asset: photoAssets.photoCoaching02, date: "2026-08-14" },
            { id: "event-class-03", asset: photoAssets.photoCoaching03, author: "SenSundy白", date: "2026-07-03" },
            { id: "event-class-04", asset: photoAssets.photoCoaching04, author: "~KY39~", date: "2026-05-22" },
        ],
    },
];

export const eventPageCopy: Record<
    Locale,
    {
        calendarSection: {
            number: string;
            title: string;
            accent: string;
            note: string;
        };
        programSection: {
            number: string;
            title: string;
            accent: string;
            note: string;
        };
        selectedDateLabel: string;
        emptyDate: string;
        monthPrevious: string;
        monthNext: string;
        weekdays: readonly string[];
        legends: Record<EventKind, string>;
        photoGroupLabel: string;
    }
> = {
    zh: {
        calendarSection: {
            number: "01 / Calendar",
            title: "周常活动｜",
            accent: "每周五 21:30",
            note: "活动时间均为北京时间（UTC+8），活动开启后将在游戏群组房间内进行。",
        },
        programSection: {
            number: "02 / Program",
            title: "提前加入群组，",
            accent: "等待本周的镜头召集",
            note: "选择活动名称查看详情。点击照片进入大图预览。",
        },
        selectedDateLabel: "Selected date · UTC+8",
        emptyDate: "这一天暂时没有已配置活动。",
        monthPrevious: "上一个有活动的月份",
        monthNext: "下一个有活动的月份",
        weekdays: ["一", "二", "三", "四", "五", "六", "日"],
        legends: { gather: "摄影展・颁奖・合照", partner: "双人挑战", class: "匿名摄影交流会" },
        photoGroupLabel: "活动照片",
    },
    en: {
        calendarSection: {
            number: "01 / Calendar",
            title: "Weekly events | ",
            accent: "Every Friday at 21:30",
            note: "All event times are shown in China Standard Time (UTC+8), and events take place in the in-game group instance.",
        },
        programSection: {
            number: "02 / Program",
            title: "Join the group ahead of time, ",
            accent: "and await this week's photo call",
            note: "Select an activity name to view its details. Select a photograph to open the viewer.",
        },
        selectedDateLabel: "Selected date · UTC+8",
        emptyDate: "No event is currently configured for this date.",
        monthPrevious: "Previous month with events",
        monthNext: "Next month with events",
        weekdays: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
        legends: {
            gather: "Exhibition · Awards · Group photo",
            partner: "Two-person Challenge",
            class: "Anonymous Photo Exchange",
        },
        photoGroupLabel: "Event photographs",
    },
};
