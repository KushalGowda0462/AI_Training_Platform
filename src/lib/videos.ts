/**
 * The videos shown on the /videos page.
 *
 * Shown as a two-column grid of equal cards, filled row by row: the first
 * entry is top left, the second top right, and so on. To add a video, add an entry here — nothing else needs
 * changing. YouTube is preferred: the video streams from YouTube rather
 * than from our hosting, and new uploads to the channel can be added by ID.
 */

export type Video = {
    /** stable key, also used in the page markup */
    id: string;
    title: string;
    /** one short line under the title */
    description: string;
    /** small label above the title, e.g. "Class experience" */
    tag: string;
    /** shown on the thumbnail, as m:ss */
    duration: string;
    /** show a "Book a demo" link with this video, e.g. when it ends on a
        book-a-demo slide that viewers cannot click */
    bookDemo?: boolean;
    /** job roles to list first in that demo form, in this order */
    demoRolesFirst?: string[];
    source:
        /** the ID in https://www.youtube.com/watch?v=<ID> */
        | { kind: "youtube"; id: string }
        /** a file in /public; write spaces as %20. poster: a still to show
            before it plays, when the video's own first frame is not a good one */
        | { kind: "file"; src: string; poster?: string };
};

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@Aurilearnai";

export const VIDEOS: Video[] = [
    {
        id: "instructor-agent",
        title: "Instructor Agent Customer Experience Video",
        description: "A complete class with the AI instructor agent, as a student experiences it.",
        tag: "Instructor Agent",
        duration: "6:25",
        source: { kind: "youtube", id: "_BNz0LMvnMk" },
    },
    {
        id: "passive-to-active",
        title: "Aurilearn - converts your Passive Content to Active, Interactive Personalized classes",
        description: "How AuriLearn turns the course material already in your LMS into live, interactive classes.",
        tag: "LMS",
        duration: "2:54",
        bookDemo: true,
        // HR and procurement buy for the LMS, so their roles lead the demo form
        demoRolesFirst: ["HR / Talent & Learning", "Procurement / Vendor Management"],
        source: { kind: "youtube", id: "eWYtWrdLBjk" },
    },
    {
        id: "lab-agent",
        title: "Lab Agent with Labs Customer Experience Video",
        description: "A hands-on lab with the lab agent guiding the learner step by step.",
        tag: "Lab Agent",
        duration: "4:10",
        source: { kind: "youtube", id: "q6ZS7q1lfGM" },
    },
    {
        id: "demo",
        title: "Come Experience Aurilearn Labs with Us",
        description: "A short introduction to AuriLearn.",
        tag: "Product demo",
        duration: "1:25",
        source: { kind: "file", src: "/Demo%20Video.mp4" },
    },
    {
        id: "gpu-infrastructure",
        title: "Master AI GPU Infrastructure",
        description: "Hands-on NVIDIA GPU architecture and high-performance networking.",
        tag: "Course preview",
        duration: "1:12",
        source: { kind: "youtube", id: "9JRlaYCPHZ8" },
    },
];
