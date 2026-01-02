const transcription = require("./transcription");

const obj = {
    participants: [
        "Nur's Innovation Within Assistance",
        "James's Innovation Within Assistance",
        "James's Fathom Notetaker",
        "Sakib's Innovation Within Assistance",
        "Fireflies.ai Notetaker James",
        "Sabbir's Fathom Notetaker",
        "James O'Connor's Scribe by Spiky",
        "James Notetaker",
        "Sabbir Hosan",
        "Sakib's Fathom Notetaker",
        "Sakib Mahmud",
        "James O'Connor",
        "Nur Uddin Shohan",
    ],
    speakingTimeLine: [
        {
            name: "Sakib Mahmud",
            start: "00:13:15",
            end: "00:13:18",
        },
        {
            name: "Sakib Mahmud",
            start: "00:13:21",
            end: "00:13:24",
        },
        {
            name: "Sakib Mahmud",
            start: "00:13:40",
            end: "00:13:43",
        },
        {
            name: "Sabbir Hosan",
            start: "00:13:37",
            end: "00:13:45",
        },
        {
            name: "Sabbir Hosan",
            start: "00:13:45",
            end: "00:13:51",
        },
        {
            name: "Sabbir Hosan",
            start: "00:13:51",
            end: "00:13:56",
        },
        {
            name: "Sakib Mahmud",
            start: "00:13:44",
            end: "00:13:58",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:01",
            end: "00:14:08",
        },
        {
            name: "Sabbir Hosan",
            start: "00:14:08",
            end: "00:14:11",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:10",
            end: "00:14:14",
        },
        {
            name: "Sabbir Hosan",
            start: "00:14:17",
            end: "00:14:20",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:18",
            end: "00:14:21",
        },
        {
            name: "Sabbir Hosan",
            start: "00:14:31",
            end: "00:14:36",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:35",
            end: "00:14:40",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:40",
            end: "00:14:43",
        },
        {
            name: "Sabbir Hosan",
            start: "00:14:43",
            end: "00:14:46",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:46",
            end: "00:14:49",
        },
        {
            name: "Sabbir Hosan",
            start: "00:14:48",
            end: "00:14:55",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:51",
            end: "00:14:57",
        },
        {
            name: "Sakib Mahmud",
            start: "00:14:57",
            end: "00:15:03",
        },
        {
            name: "Sabbir Hosan",
            start: "00:14:56",
            end: "00:15:03",
        },
        {
            name: "Sakib Mahmud",
            start: "00:15:04",
            end: "00:15:09",
        },
        {
            name: "Sabbir Hosan",
            start: "00:15:07",
            end: "00:15:11",
        },
        {
            name: "Sabbir Hosan",
            start: "00:15:20",
            end: "00:15:23",
        },
        {
            name: "Sakib Mahmud",
            start: "00:15:17",
            end: "00:15:23",
        },
        {
            name: "Sakib Mahmud",
            start: "00:15:26",
            end: "00:15:29",
        },
        {
            name: "Sabbir Hosan",
            start: "00:15:33",
            end: "00:15:36",
        },
        {
            name: "Sabbir Hosan",
            start: "00:15:42",
            end: "00:15:50",
        },
        {
            name: "Sakib Mahmud",
            start: "00:15:46",
            end: "00:15:50",
        },
        {
            name: "Sakib Mahmud",
            start: "00:15:58",
            end: "00:16:01",
        },
        {
            name: "Sakib Mahmud",
            start: "00:16:02",
            end: "00:16:05",
        },
        {
            name: "Sabbir Hosan",
            start: "00:15:50",
            end: "00:16:05",
        },
        {
            name: "Sakib Mahmud",
            start: "00:16:06",
            end: "00:16:12",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:08",
            end: "00:16:14",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:15",
            end: "00:16:18",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:19",
            end: "00:16:22",
        },
        {
            name: "Sakib Mahmud",
            start: "00:16:24",
            end: "00:16:27",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:23",
            end: "00:16:28",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:30",
            end: "00:16:35",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:36",
            end: "00:16:39",
        },
        {
            name: "Sakib Mahmud",
            start: "00:16:28",
            end: "00:16:46",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:45",
            end: "00:16:48",
        },
        {
            name: "Sakib Mahmud",
            start: "00:16:47",
            end: "00:16:51",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:49",
            end: "00:16:52",
        },
        {
            name: "Sakib Mahmud",
            start: "00:16:53",
            end: "00:17:01",
        },
        {
            name: "Sabbir Hosan",
            start: "00:16:56",
            end: "00:17:05",
        },
        {
            name: "Sakib Mahmud",
            start: "00:17:02",
            end: "00:17:05",
        },
        {
            name: "James O'Connor",
            start: "00:17:04",
            end: "00:17:07",
        },
        {
            name: "Sakib Mahmud",
            start: "00:17:06",
            end: "00:17:09",
        },
        {
            name: "Sabbir Hosan",
            start: "00:17:06",
            end: "00:17:09",
        },
        {
            name: "James O'Connor",
            start: "00:17:08",
            end: "00:17:11",
        },
        {
            name: "Sabbir Hosan",
            start: "00:17:11",
            end: "00:17:14",
        },
        {
            name: "James O'Connor",
            start: "00:17:20",
            end: "00:17:23",
        },
        {
            name: "Sabbir Hosan",
            start: "00:17:22",
            end: "00:17:26",
        },
        {
            name: "Sabbir Hosan",
            start: "00:17:27",
            end: "00:17:32",
        },
        {
            name: "James O'Connor",
            start: "00:17:27",
            end: "00:17:40",
        },
        {
            name: "Sabbir Hosan",
            start: "00:17:42",
            end: "00:17:45",
        },
        {
            name: "Sabbir Hosan",
            start: "00:17:47",
            end: "00:17:50",
        },
        {
            name: "Sabbir Hosan",
            start: "00:17:52",
            end: "00:17:58",
        },
        {
            name: "James O'Connor",
            start: "00:17:41",
            end: "00:18:00",
        },
        {
            name: "James O'Connor",
            start: "00:18:01",
            end: "00:18:04",
        },
        {
            name: "James O'Connor",
            start: "00:18:06",
            end: "00:18:09",
        },
        {
            name: "Sabbir Hosan",
            start: "00:18:07",
            end: "00:18:10",
        },
        {
            name: "Sabbir Hosan",
            start: "00:18:12",
            end: "00:18:16",
        },
        {
            name: "Sakib Mahmud",
            start: "00:18:18",
            end: "00:18:21",
        },
        {
            name: "James O'Connor",
            start: "00:18:10",
            end: "00:18:27",
        },
        {
            name: "James O'Connor",
            start: "00:18:28",
            end: "00:18:34",
        },
        {
            name: "Sabbir Hosan",
            start: "00:18:25",
            end: "00:18:38",
        },
        {
            name: "James O'Connor",
            start: "00:18:35",
            end: "00:18:39",
        },
        {
            name: "Sakib Mahmud",
            start: "00:18:29",
            end: "00:18:45",
        },
        {
            name: "James O'Connor",
            start: "00:18:39",
            end: "00:18:48",
        },
        {
            name: "Sabbir Hosan",
            start: "00:18:42",
            end: "00:18:48",
        },
        {
            name: "James O'Connor",
            start: "00:18:50",
            end: "00:18:53",
        },
        {
            name: "Sabbir Hosan",
            start: "00:18:58",
            end: "00:19:01",
        },
        {
            name: "James O'Connor",
            start: "00:18:54",
            end: "00:19:04",
        },
        {
            name: "Sabbir Hosan",
            start: "00:19:08",
            end: "00:19:11",
        },
        {
            name: "James O'Connor",
            start: "00:19:04",
            end: "00:19:20",
        },
        {
            name: "James O'Connor",
            start: "00:19:21",
            end: "00:19:33",
        },
        {
            name: "Sakib Mahmud",
            start: "00:19:32",
            end: "00:19:35",
        },
        {
            name: "Sabbir Hosan",
            start: "00:19:31",
            end: "00:19:36",
        },
        {
            name: "James O'Connor",
            start: "00:19:34",
            end: "00:19:37",
        },
        {
            name: "Sabbir Hosan",
            start: "00:19:39",
            end: "00:19:42",
        },
        {
            name: "James O'Connor",
            start: "00:19:39",
            end: "00:19:55",
        },
        {
            name: "James O'Connor",
            start: "00:19:59",
            end: "00:20:02",
        },
        {
            name: "James O'Connor",
            start: "00:20:03",
            end: "00:20:09",
        },
        {
            name: "James O'Connor",
            start: "00:20:09",
            end: "00:20:16",
        },
        {
            name: "Sabbir Hosan",
            start: "00:20:13",
            end: "00:20:16",
        },
        {
            name: "James O'Connor",
            start: "00:20:17",
            end: "00:20:20",
        },
        {
            name: "Sabbir Hosan",
            start: "00:20:23",
            end: "00:20:27",
        },
        {
            name: "James O'Connor",
            start: "00:20:21",
            end: "00:20:27",
        },
        {
            name: "James O'Connor",
            start: "00:20:28",
            end: "00:20:31",
        },
        {
            name: "Sakib Mahmud",
            start: "00:20:31",
            end: "00:20:34",
        },
        {
            name: "James O'Connor",
            start: "00:20:31",
            end: "00:20:34",
        },
        {
            name: "James O'Connor",
            start: "00:20:36",
            end: "00:20:40",
        },
        {
            name: "Sabbir Hosan",
            start: "00:20:36",
            end: "00:20:41",
        },
        {
            name: "Sakib Mahmud",
            start: "00:20:38",
            end: "00:20:48",
        },
        {
            name: "James O'Connor",
            start: "00:20:42",
            end: "00:21:01",
        },
        {
            name: "James O'Connor",
            start: "00:21:01",
            end: "00:21:06",
        },
        {
            name: "James O'Connor",
            start: "00:21:07",
            end: "00:21:12",
        },
        {
            name: "James O'Connor",
            start: "00:21:13",
            end: "00:21:16",
        },
        {
            name: "Sabbir Hosan",
            start: "00:21:15",
            end: "00:21:18",
        },
        {
            name: "Sabbir Hosan",
            start: "00:21:19",
            end: "00:21:25",
        },
        {
            name: "Sakib Mahmud",
            start: "00:21:18",
            end: "00:21:28",
        },
        {
            name: "James O'Connor",
            start: "00:21:16",
            end: "00:21:30",
        },
        {
            name: "Sabbir Hosan",
            start: "00:21:36",
            end: "00:21:43",
        },
        {
            name: "James O'Connor",
            start: "00:21:32",
            end: "00:21:43",
        },
        {
            name: "Sakib Mahmud",
            start: "00:21:43",
            end: "00:21:48",
        },
        {
            name: "James O'Connor",
            start: "00:21:43",
            end: "00:21:50",
        },
        {
            name: "James O'Connor",
            start: "00:21:50",
            end: "00:22:03",
        },
        {
            name: "Sakib Mahmud",
            start: "00:22:02",
            end: "00:22:05",
        },
        {
            name: "Sabbir Hosan",
            start: "00:22:02",
            end: "00:22:06",
        },
        {
            name: "James O'Connor",
            start: "00:22:03",
            end: "00:22:12",
        },
        {
            name: "James O'Connor",
            start: "00:22:14",
            end: "00:22:31",
        },
        {
            name: "Sakib Mahmud",
            start: "00:22:33",
            end: "00:22:36",
        },
        {
            name: "James O'Connor",
            start: "00:22:33",
            end: "00:22:38",
        },
        {
            name: "James O'Connor",
            start: "00:22:38",
            end: "00:22:55",
        },
        {
            name: "James O'Connor",
            start: "00:22:55",
            end: "00:23:00",
        },
        {
            name: "Sakib Mahmud",
            start: "00:23:17",
            end: "00:23:20",
        },
        {
            name: "James O'Connor",
            start: "00:23:02",
            end: "00:23:21",
        },
        {
            name: "James O'Connor",
            start: "00:23:21",
            end: "00:23:27",
        },
        {
            name: "Sakib Mahmud",
            start: "00:23:22",
            end: "00:23:30",
        },
        {
            name: "Sakib Mahmud",
            start: "00:23:31",
            end: "00:23:40",
        },
        {
            name: "James O'Connor",
            start: "00:23:43",
            end: "00:23:46",
        },
        {
            name: "Sakib Mahmud",
            start: "00:23:41",
            end: "00:23:46",
        },
        {
            name: "Sakib Mahmud",
            start: "00:23:47",
            end: "00:23:51",
        },
        {
            name: "James O'Connor",
            start: "00:23:54",
            end: "00:23:57",
        },
        {
            name: "Sakib Mahmud",
            start: "00:23:55",
            end: "00:23:58",
        },
        {
            name: "James O'Connor",
            start: "00:24:01",
            end: "00:24:05",
        },
        {
            name: "Sakib Mahmud",
            start: "00:24:09",
            end: "00:24:12",
        },
        {
            name: "James O'Connor",
            start: "00:24:07",
            end: "00:24:17",
        },
        {
            name: "James O'Connor",
            start: "00:24:19",
            end: "00:24:27",
        },
        {
            name: "James O'Connor",
            start: "00:24:29",
            end: "00:24:40",
        },
        {
            name: "James O'Connor",
            start: "00:24:41",
            end: "00:24:44",
        },
        {
            name: "James O'Connor",
            start: "00:24:49",
            end: "00:24:55",
        },
        {
            name: "James O'Connor",
            start: "00:24:56",
            end: "00:25:04",
        },
        {
            name: "James O'Connor",
            start: "00:25:06",
            end: "00:25:15",
        },
        {
            name: "Sabbir Hosan",
            start: "00:25:15",
            end: "00:25:19",
        },
        {
            name: "Sabbir Hosan",
            start: "00:25:21",
            end: "00:25:26",
        },
        {
            name: "Sakib Mahmud",
            start: "00:25:16",
            end: "00:25:32",
        },
        {
            name: "Sakib Mahmud",
            start: "00:25:37",
            end: "00:25:41",
        },
        {
            name: "James O'Connor",
            start: "00:25:45",
            end: "00:25:59",
        },
        {
            name: "James O'Connor",
            start: "00:25:59",
            end: "00:26:02",
        },
        {
            name: "James O'Connor",
            start: "00:26:04",
            end: "00:26:10",
        },
        {
            name: "James O'Connor",
            start: "00:26:14",
            end: "00:26:17",
        },
        {
            name: "Sakib Mahmud",
            start: "00:26:20",
            end: "00:26:23",
        },
        {
            name: "James O'Connor",
            start: "00:26:19",
            end: "00:26:29",
        },
        {
            name: "James O'Connor",
            start: "00:26:31",
            end: "00:26:34",
        },
        {
            name: "James O'Connor",
            start: "00:26:36",
            end: "00:26:39",
        },
        {
            name: "James O'Connor",
            start: "00:26:42",
            end: "00:26:46",
        },
        {
            name: "Sakib Mahmud",
            start: "00:26:41",
            end: "00:26:52",
        },
        {
            name: "James O'Connor",
            start: "00:27:00",
            end: "00:27:03",
        },
        {
            name: "Sakib Mahmud",
            start: "00:26:56",
            end: "00:27:04",
        },
        {
            name: "Sakib Mahmud",
            start: "00:27:04",
            end: "00:27:10",
        },
        {
            name: "Sakib Mahmud",
            start: "00:27:11",
            end: "00:27:20",
        },
        {
            name: "Sakib Mahmud",
            start: "00:27:22",
            end: "00:27:28",
        },
        {
            name: "Sakib Mahmud",
            start: "00:27:28",
            end: "00:27:31",
        },
        {
            name: "James O'Connor",
            start: "00:27:33",
            end: "00:27:37",
        },
        {
            name: "James O'Connor",
            start: "00:27:37",
            end: "00:27:40",
        },
        {
            name: "James O'Connor",
            start: "00:27:41",
            end: "00:27:44",
        },
        {
            name: "James O'Connor",
            start: "00:27:45",
            end: "00:27:48",
        },
        {
            name: "Sakib Mahmud",
            start: "00:27:37",
            end: "00:27:53",
        },
        {
            name: "Sakib Mahmud",
            start: "00:27:54",
            end: "00:28:02",
        },
        {
            name: "Sakib Mahmud",
            start: "00:28:03",
            end: "00:28:08",
        },
        {
            name: "Sakib Mahmud",
            start: "00:28:19",
            end: "00:28:22",
        },
        {
            name: "Sakib Mahmud",
            start: "00:28:23",
            end: "00:28:26",
        },
        {
            name: "James O'Connor",
            start: "00:28:09",
            end: "00:28:27",
        },
        {
            name: "James O'Connor",
            start: "00:28:27",
            end: "00:28:30",
        },
        {
            name: "Sakib Mahmud",
            start: "00:28:28",
            end: "00:28:32",
        },
        {
            name: "James O'Connor",
            start: "00:28:35",
            end: "00:28:41",
        },
        {
            name: "Sakib Mahmud",
            start: "00:28:33",
            end: "00:28:41",
        },
        {
            name: "James O'Connor",
            start: "00:28:42",
            end: "00:28:53",
        },
        {
            name: "James O'Connor",
            start: "00:28:54",
            end: "00:28:57",
        },
        {
            name: "Sakib Mahmud",
            start: "00:29:00",
            end: "00:29:03",
        },
        {
            name: "Sakib Mahmud",
            start: "00:29:03",
            end: "00:29:06",
        },
        {
            name: "James O'Connor",
            start: "00:29:03",
            end: "00:29:08",
        },
        {
            name: "Sakib Mahmud",
            start: "00:29:07",
            end: "00:29:10",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:29:07",
            end: "00:29:14",
        },
        {
            name: "Sakib Mahmud",
            start: "00:29:11",
            end: "00:29:17",
        },
        {
            name: "James O'Connor",
            start: "00:29:10",
            end: "00:29:19",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:29:20",
            end: "00:29:23",
        },
        {
            name: "Sakib Mahmud",
            start: "00:29:23",
            end: "00:29:32",
        },
        {
            name: "James O'Connor",
            start: "00:29:30",
            end: "00:29:33",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:29:49",
            end: "00:29:52",
        },
        {
            name: "James O'Connor",
            start: "00:29:42",
            end: "00:30:03",
        },
        {
            name: "James O'Connor",
            start: "00:30:04",
            end: "00:30:07",
        },
        {
            name: "James O'Connor",
            start: "00:30:07",
            end: "00:30:10",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:30:09",
            end: "00:30:12",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:30:14",
            end: "00:30:17",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:30:22",
            end: "00:30:25",
        },
        {
            name: "James O'Connor",
            start: "00:30:11",
            end: "00:30:28",
        },
        {
            name: "James O'Connor",
            start: "00:30:28",
            end: "00:30:38",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:30:38",
            end: "00:30:48",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:30:49",
            end: "00:30:57",
        },
        {
            name: "James O'Connor",
            start: "00:30:58",
            end: "00:31:01",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:30:58",
            end: "00:31:01",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:31:02",
            end: "00:31:05",
        },
        {
            name: "James O'Connor",
            start: "00:31:06",
            end: "00:31:11",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:31:08",
            end: "00:31:14",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:31:22",
            end: "00:31:25",
        },
        {
            name: "James O'Connor",
            start: "00:31:18",
            end: "00:31:29",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:31:27",
            end: "00:31:30",
        },
        {
            name: "James O'Connor",
            start: "00:31:31",
            end: "00:31:34",
        },
        {
            name: "James O'Connor",
            start: "00:31:42",
            end: "00:31:46",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:31:36",
            end: "00:31:50",
        },
        {
            name: "James O'Connor",
            start: "00:31:47",
            end: "00:31:51",
        },
        {
            name: "Sakib Mahmud",
            start: "00:32:01",
            end: "00:32:04",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:31:54",
            end: "00:32:04",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:32:07",
            end: "00:32:15",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:32:16",
            end: "00:32:23",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:32:23",
            end: "00:32:34",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:32:38",
            end: "00:32:44",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:32:45",
            end: "00:32:57",
        },
        {
            name: "James O'Connor",
            start: "00:32:57",
            end: "00:33:05",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:32:59",
            end: "00:33:05",
        },
        {
            name: "James O'Connor",
            start: "00:33:08",
            end: "00:33:11",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:33:05",
            end: "00:33:12",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:33:13",
            end: "00:33:16",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:33:18",
            end: "00:33:25",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:33:26",
            end: "00:33:31",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:33:34",
            end: "00:33:40",
        },
        {
            name: "James O'Connor",
            start: "00:33:42",
            end: "00:33:45",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:33:46",
            end: "00:33:49",
        },
        {
            name: "James O'Connor",
            start: "00:33:46",
            end: "00:33:51",
        },
        {
            name: "James O'Connor",
            start: "00:33:51",
            end: "00:33:54",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:33:55",
            end: "00:34:12",
        },
        {
            name: "James O'Connor",
            start: "00:34:14",
            end: "00:34:18",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:34:14",
            end: "00:34:20",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:34:21",
            end: "00:34:24",
        },
        {
            name: "James O'Connor",
            start: "00:34:49",
            end: "00:34:53",
        },
        {
            name: "James O'Connor",
            start: "00:34:53",
            end: "00:35:01",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:34:55",
            end: "00:35:01",
        },
        {
            name: "James O'Connor",
            start: "00:35:02",
            end: "00:35:05",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:35:02",
            end: "00:35:05",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:35:05",
            end: "00:35:18",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:35:19",
            end: "00:35:24",
        },
        {
            name: "James O'Connor",
            start: "00:35:30",
            end: "00:35:33",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:35:26",
            end: "00:35:33",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:35:34",
            end: "00:35:40",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:35:41",
            end: "00:35:48",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:35:50",
            end: "00:36:04",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:04",
            end: "00:36:10",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:10",
            end: "00:36:23",
        },
        {
            name: "James O'Connor",
            start: "00:36:26",
            end: "00:36:29",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:24",
            end: "00:36:30",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:30",
            end: "00:36:33",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:34",
            end: "00:36:38",
        },
        {
            name: "James O'Connor",
            start: "00:36:40",
            end: "00:36:43",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:39",
            end: "00:36:46",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:46",
            end: "00:36:54",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:55",
            end: "00:36:58",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:36:58",
            end: "00:37:07",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:37:08",
            end: "00:37:14",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:37:16",
            end: "00:37:25",
        },
        {
            name: "James O'Connor",
            start: "00:37:21",
            end: "00:37:32",
        },
        {
            name: "James O'Connor",
            start: "00:37:33",
            end: "00:37:42",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:37:38",
            end: "00:37:52",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:37:53",
            end: "00:37:56",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:37:57",
            end: "00:38:02",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:38:04",
            end: "00:38:13",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:38:14",
            end: "00:38:17",
        },
        {
            name: "James O'Connor",
            start: "00:38:29",
            end: "00:38:32",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:38:20",
            end: "00:38:34",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:38:35",
            end: "00:38:39",
        },
        {
            name: "James O'Connor",
            start: "00:38:43",
            end: "00:38:46",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:38:42",
            end: "00:38:46",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:38:49",
            end: "00:38:52",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:38:52",
            end: "00:39:01",
        },
        {
            name: "James O'Connor",
            start: "00:39:03",
            end: "00:39:06",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:39:03",
            end: "00:39:08",
        },
        {
            name: "James O'Connor",
            start: "00:39:09",
            end: "00:39:12",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:39:10",
            end: "00:39:17",
        },
        {
            name: "James O'Connor",
            start: "00:39:14",
            end: "00:39:24",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:39:18",
            end: "00:39:32",
        },
        {
            name: "James O'Connor",
            start: "00:39:27",
            end: "00:39:35",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:39:35",
            end: "00:39:40",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:39:41",
            end: "00:40:02",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:40:04",
            end: "00:40:07",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:40:07",
            end: "00:40:10",
        },
        {
            name: "James O'Connor",
            start: "00:40:15",
            end: "00:40:18",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:40:10",
            end: "00:40:19",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:40:21",
            end: "00:40:28",
        },
        {
            name: "James O'Connor",
            start: "00:40:25",
            end: "00:40:28",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:40:30",
            end: "00:40:39",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:40:42",
            end: "00:40:47",
        },
        {
            name: "James O'Connor",
            start: "00:40:46",
            end: "00:40:59",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:40:57",
            end: "00:41:03",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:41:03",
            end: "00:41:06",
        },
        {
            name: "James O'Connor",
            start: "00:41:13",
            end: "00:41:16",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:41:06",
            end: "00:41:16",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:41:16",
            end: "00:41:20",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:41:23",
            end: "00:41:32",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:41:32",
            end: "00:42:09",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:42:11",
            end: "00:42:19",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:42:21",
            end: "00:42:32",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:42:34",
            end: "00:42:53",
        },
        {
            name: "James O'Connor",
            start: "00:42:54",
            end: "00:43:05",
        },
        {
            name: "James O'Connor",
            start: "00:43:06",
            end: "00:43:09",
        },
        {
            name: "James O'Connor",
            start: "00:43:13",
            end: "00:43:16",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:43:12",
            end: "00:43:22",
        },
        {
            name: "James O'Connor",
            start: "00:43:32",
            end: "00:43:35",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:43:22",
            end: "00:43:55",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:44:00",
            end: "00:44:03",
        },
        {
            name: "James O'Connor",
            start: "00:43:55",
            end: "00:44:18",
        },
        {
            name: "James O'Connor",
            start: "00:44:19",
            end: "00:44:24",
        },
        {
            name: "James O'Connor",
            start: "00:44:25",
            end: "00:44:31",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:44:28",
            end: "00:44:35",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:44:35",
            end: "00:44:38",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:44:39",
            end: "00:44:47",
        },
        {
            name: "James O'Connor",
            start: "00:44:47",
            end: "00:44:50",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:44:50",
            end: "00:44:53",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:44:57",
            end: "00:45:00",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:45:00",
            end: "00:45:05",
        },
        {
            name: "James O'Connor",
            start: "00:45:28",
            end: "00:45:31",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:45:08",
            end: "00:45:33",
        },
        {
            name: "James O'Connor",
            start: "00:45:32",
            end: "00:45:43",
        },
        {
            name: "James O'Connor",
            start: "00:45:43",
            end: "00:45:46",
        },
        {
            name: "James O'Connor",
            start: "00:45:48",
            end: "00:45:54",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:45:53",
            end: "00:45:56",
        },
        {
            name: "James O'Connor",
            start: "00:45:54",
            end: "00:45:57",
        },
        {
            name: "James O'Connor",
            start: "00:46:29",
            end: "00:46:33",
        },
        {
            name: "James O'Connor",
            start: "00:46:47",
            end: "00:46:54",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:46:55",
            end: "00:47:02",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:47:03",
            end: "00:47:06",
        },
        {
            name: "James O'Connor",
            start: "00:47:02",
            end: "00:47:10",
        },
        {
            name: "James O'Connor",
            start: "00:47:12",
            end: "00:47:20",
        },
        {
            name: "James O'Connor",
            start: "00:47:20",
            end: "00:47:23",
        },
        {
            name: "James O'Connor",
            start: "00:47:25",
            end: "00:47:29",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:47:28",
            end: "00:47:31",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:47:31",
            end: "00:47:38",
        },
        {
            name: "James O'Connor",
            start: "00:47:38",
            end: "00:47:41",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:47:39",
            end: "00:47:44",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:47:46",
            end: "00:47:49",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:47:52",
            end: "00:47:58",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:47:58",
            end: "00:48:01",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:48:03",
            end: "00:48:06",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:48:08",
            end: "00:48:11",
        },
        {
            name: "James O'Connor",
            start: "00:48:06",
            end: "00:48:19",
        },
        {
            name: "James O'Connor",
            start: "00:48:19",
            end: "00:48:30",
        },
        {
            name: "James O'Connor",
            start: "00:48:32",
            end: "00:48:37",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:48:35",
            end: "00:48:38",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:48:39",
            end: "00:48:42",
        },
        {
            name: "James O'Connor",
            start: "00:48:37",
            end: "00:48:46",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:48:46",
            end: "00:48:49",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:48:54",
            end: "00:48:58",
        },
        {
            name: "Sabbir Hosan",
            start: "00:48:59",
            end: "00:49:02",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:48:58",
            end: "00:49:02",
        },
        {
            name: "Sakib Mahmud",
            start: "00:48:54",
            end: "00:49:08",
        },
        {
            name: "Sakib Mahmud",
            start: "00:49:09",
            end: "00:49:12",
        },
        {
            name: "James O'Connor",
            start: "00:49:15",
            end: "00:49:18",
        },
        {
            name: "Sakib Mahmud",
            start: "00:49:13",
            end: "00:49:23",
        },
        {
            name: "Sakib Mahmud",
            start: "00:49:24",
            end: "00:49:29",
        },
        {
            name: "Sakib Mahmud",
            start: "00:49:29",
            end: "00:49:32",
        },
        {
            name: "James O'Connor",
            start: "00:49:36",
            end: "00:49:43",
        },
        {
            name: "Sakib Mahmud",
            start: "00:49:43",
            end: "00:49:46",
        },
        {
            name: "James O'Connor",
            start: "00:49:44",
            end: "00:49:53",
        },
        {
            name: "James O'Connor",
            start: "00:49:54",
            end: "00:50:01",
        },
        {
            name: "Sakib Mahmud",
            start: "00:50:04",
            end: "00:50:08",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:50:04",
            end: "00:50:12",
        },
        {
            name: "Sabbir Hosan",
            start: "00:50:08",
            end: "00:50:13",
        },
        {
            name: "Sabbir Hosan",
            start: "00:50:13",
            end: "00:50:16",
        },
        {
            name: "Sabbir Hosan",
            start: "00:50:17",
            end: "00:50:23",
        },
        {
            name: "James O'Connor",
            start: "00:50:22",
            end: "00:50:30",
        },
        {
            name: "James O'Connor",
            start: "00:50:35",
            end: "00:50:41",
        },
        {
            name: "Sabbir Hosan",
            start: "00:50:39",
            end: "00:50:42",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:50:39",
            end: "00:50:42",
        },
        {
            name: "Sakib Mahmud",
            start: "00:50:42",
            end: "00:50:53",
        },
        {
            name: "Sakib Mahmud",
            start: "00:50:53",
            end: "00:50:56",
        },
        {
            name: "Sakib Mahmud",
            start: "00:50:58",
            end: "00:51:12",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:51:15",
            end: "00:51:21",
        },
        {
            name: "Sakib Mahmud",
            start: "00:51:14",
            end: "00:51:24",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:51:22",
            end: "00:51:34",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:51:34",
            end: "00:51:42",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:51:42",
            end: "00:51:45",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:51:47",
            end: "00:51:50",
        },
        {
            name: "James O'Connor",
            start: "00:51:42",
            end: "00:51:57",
        },
        {
            name: "James O'Connor",
            start: "00:52:01",
            end: "00:52:04",
        },
        {
            name: "James O'Connor",
            start: "00:52:04",
            end: "00:52:07",
        },
        {
            name: "James O'Connor",
            start: "00:52:10",
            end: "00:52:13",
        },
        {
            name: "James O'Connor",
            start: "00:52:13",
            end: "00:52:17",
        },
        {
            name: "James O'Connor",
            start: "00:52:18",
            end: "00:52:25",
        },
        {
            name: "Sakib Mahmud",
            start: "00:52:22",
            end: "00:52:31",
        },
        {
            name: "Sakib Mahmud",
            start: "00:52:35",
            end: "00:52:54",
        },
        {
            name: "Sakib Mahmud",
            start: "00:52:55",
            end: "00:52:59",
        },
        {
            name: "James O'Connor",
            start: "00:52:54",
            end: "00:53:00",
        },
        {
            name: "James O'Connor",
            start: "00:53:01",
            end: "00:53:04",
        },
        {
            name: "James O'Connor",
            start: "00:53:05",
            end: "00:53:13",
        },
        {
            name: "Sakib Mahmud",
            start: "00:53:12",
            end: "00:53:17",
        },
        {
            name: "James O'Connor",
            start: "00:53:22",
            end: "00:53:26",
        },
        {
            name: "Sakib Mahmud",
            start: "00:53:17",
            end: "00:53:33",
        },
        {
            name: "Sakib Mahmud",
            start: "00:53:33",
            end: "00:53:36",
        },
        {
            name: "James O'Connor",
            start: "00:53:29",
            end: "00:53:45",
        },
        {
            name: "James O'Connor",
            start: "00:53:46",
            end: "00:54:01",
        },
        {
            name: "Sakib Mahmud",
            start: "00:54:02",
            end: "00:54:05",
        },
        {
            name: "James O'Connor",
            start: "00:54:02",
            end: "00:54:08",
        },
        {
            name: "James O'Connor",
            start: "00:54:09",
            end: "00:54:15",
        },
        {
            name: "James O'Connor",
            start: "00:54:15",
            end: "00:54:25",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:54:19",
            end: "00:54:28",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:54:32",
            end: "00:54:35",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:54:36",
            end: "00:54:39",
        },
        {
            name: "James O'Connor",
            start: "00:54:41",
            end: "00:54:44",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:54:42",
            end: "00:54:50",
        },
        {
            name: "James O'Connor",
            start: "00:54:50",
            end: "00:54:53",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:54:50",
            end: "00:54:57",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:54:58",
            end: "00:55:01",
        },
        {
            name: "James O'Connor",
            start: "00:55:03",
            end: "00:55:06",
        },
        {
            name: "James O'Connor",
            start: "00:55:15",
            end: "00:55:18",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:55:03",
            end: "00:55:19",
        },
        {
            name: "Sakib Mahmud",
            start: "00:55:23",
            end: "00:55:26",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:55:20",
            end: "00:55:27",
        },
        {
            name: "James O'Connor",
            start: "00:55:29",
            end: "00:55:32",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:55:29",
            end: "00:55:37",
        },
        {
            name: "James O'Connor",
            start: "00:55:37",
            end: "00:55:40",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:55:37",
            end: "00:55:40",
        },
        {
            name: "Sakib Mahmud",
            start: "00:55:36",
            end: "00:55:44",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:55:49",
            end: "00:55:52",
        },
        {
            name: "James O'Connor",
            start: "00:55:49",
            end: "00:55:54",
        },
        {
            name: "James O'Connor",
            start: "00:55:54",
            end: "00:55:58",
        },
        {
            name: "James O'Connor",
            start: "00:56:00",
            end: "00:56:05",
        },
        {
            name: "James O'Connor",
            start: "00:56:07",
            end: "00:56:10",
        },
        {
            name: "James O'Connor",
            start: "00:56:12",
            end: "00:56:15",
        },
        {
            name: "James O'Connor",
            start: "00:56:15",
            end: "00:56:20",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:56:18",
            end: "00:56:21",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:56:22",
            end: "00:56:27",
        },
        {
            name: "James O'Connor",
            start: "00:56:23",
            end: "00:56:28",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:56:27",
            end: "00:56:30",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:56:31",
            end: "00:56:34",
        },
        {
            name: "James O'Connor",
            start: "00:56:31",
            end: "00:56:37",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:56:35",
            end: "00:56:38",
        },
        {
            name: "James O'Connor",
            start: "00:56:38",
            end: "00:56:43",
        },
        {
            name: "James O'Connor",
            start: "00:56:46",
            end: "00:56:51",
        },
        {
            name: "James O'Connor",
            start: "00:56:56",
            end: "00:56:59",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:56:55",
            end: "00:56:59",
        },
        {
            name: "James O'Connor",
            start: "00:57:02",
            end: "00:57:08",
        },
        {
            name: "James O'Connor",
            start: "00:57:15",
            end: "00:57:18",
        },
        {
            name: "James O'Connor",
            start: "00:57:21",
            end: "00:57:24",
        },
        {
            name: "James O'Connor",
            start: "00:57:25",
            end: "00:57:28",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:57:28",
            end: "00:57:31",
        },
        {
            name: "James O'Connor",
            start: "00:57:30",
            end: "00:57:38",
        },
        {
            name: "James O'Connor",
            start: "00:57:40",
            end: "00:57:43",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:57:42",
            end: "00:57:47",
        },
        {
            name: "James O'Connor",
            start: "00:57:44",
            end: "00:57:49",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:57:55",
            end: "00:57:58",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:58:06",
            end: "00:58:09",
        },
        {
            name: "James O'Connor",
            start: "00:57:49",
            end: "00:58:12",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:58:20",
            end: "00:58:23",
        },
        {
            name: "James O'Connor",
            start: "00:58:12",
            end: "00:58:24",
        },
        {
            name: "James O'Connor",
            start: "00:58:25",
            end: "00:58:30",
        },
        {
            name: "James O'Connor",
            start: "00:58:30",
            end: "00:58:41",
        },
        {
            name: "James O'Connor",
            start: "00:58:42",
            end: "00:58:45",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:59:01",
            end: "00:59:04",
        },
        {
            name: "James O'Connor",
            start: "00:58:46",
            end: "00:59:05",
        },
        {
            name: "Nur Uddin Shohan",
            start: "00:59:15",
            end: "00:59:18",
        },
        {
            name: "James O'Connor",
            start: "00:59:06",
            end: "00:59:20",
        },
        {
            name: "James O'Connor",
            start: "00:59:20",
            end: "00:59:28",
        },
        {
            name: "James O'Connor",
            start: "00:59:29",
            end: "00:59:38",
        },
        {
            name: "James O'Connor",
            start: "00:59:38",
            end: "00:59:50",
        },
        {
            name: "James O'Connor",
            start: "00:59:52",
            end: "00:59:55",
        },
        {
            name: "James O'Connor",
            start: "00:59:56",
            end: "00:59:59",
        },
        {
            name: "James O'Connor",
            start: "01:00:00",
            end: "01:00:06",
        },
        {
            name: "James O'Connor",
            start: "01:00:10",
            end: "01:00:15",
        },
        {
            name: "James O'Connor",
            start: "01:00:15",
            end: "01:00:22",
        },
        {
            name: "James O'Connor",
            start: "01:00:23",
            end: "01:00:27",
        },
        {
            name: "James O'Connor",
            start: "01:00:28",
            end: "01:00:42",
        },
        {
            name: "James O'Connor",
            start: "01:00:43",
            end: "01:00:46",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:00:48",
            end: "01:00:51",
        },
        {
            name: "James O'Connor",
            start: "01:00:48",
            end: "01:00:59",
        },
        {
            name: "James O'Connor",
            start: "01:01:00",
            end: "01:01:04",
        },
        {
            name: "James O'Connor",
            start: "01:01:07",
            end: "01:01:17",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:01:17",
            end: "01:01:20",
        },
        {
            name: "James O'Connor",
            start: "01:01:17",
            end: "01:01:27",
        },
        {
            name: "James O'Connor",
            start: "01:01:30",
            end: "01:01:33",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:01:31",
            end: "01:01:45",
        },
        {
            name: "James O'Connor",
            start: "01:01:49",
            end: "01:01:52",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:01:46",
            end: "01:01:58",
        },
        {
            name: "James O'Connor",
            start: "01:02:01",
            end: "01:02:06",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:02:01",
            end: "01:02:06",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:02:07",
            end: "01:02:12",
        },
        {
            name: "James O'Connor",
            start: "01:02:07",
            end: "01:02:15",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:02:17",
            end: "01:02:20",
        },
        {
            name: "James O'Connor",
            start: "01:02:16",
            end: "01:02:25",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:02:26",
            end: "01:02:29",
        },
        {
            name: "James O'Connor",
            start: "01:02:25",
            end: "01:02:39",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:02:40",
            end: "01:02:44",
        },
        {
            name: "James O'Connor",
            start: "01:02:40",
            end: "01:02:46",
        },
        {
            name: "James O'Connor",
            start: "01:02:47",
            end: "01:02:54",
        },
        {
            name: "James O'Connor",
            start: "01:02:54",
            end: "01:02:57",
        },
        {
            name: "James O'Connor",
            start: "01:02:57",
            end: "01:03:02",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:03:03",
            end: "01:03:06",
        },
        {
            name: "James O'Connor",
            start: "01:03:02",
            end: "01:03:18",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:03:18",
            end: "01:03:21",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:03:23",
            end: "01:03:26",
        },
        {
            name: "James O'Connor",
            start: "01:03:19",
            end: "01:03:27",
        },
        {
            name: "Nur Uddin Shohan",
            start: "01:03:27",
            end: "01:03:30",
        },
    ],
};
function convertTime(timeStr) {
    const [hh, mm, ss] = timeStr.split(":").map(Number);
    return hh * 3600 + mm * 60 + ss;
}

const modifiedObj = {};
modifiedObj.participants = obj.participants;
modifiedObj.speakingTimeLine = [];

for (let idx = 0; idx < obj.speakingTimeLine.length; idx++) {
    obj.speakingTimeLine[idx].start = convertTime(obj.speakingTimeLine[idx].start);
    obj.speakingTimeLine[idx].end = convertTime(obj.speakingTimeLine[idx].end);

    if (idx === 0 || obj.speakingTimeLine[idx - 1].name !== obj.speakingTimeLine[idx].name) {
        modifiedObj.speakingTimeLine.push(obj.speakingTimeLine[idx]);
    } else {
        modifiedObj.speakingTimeLine.at(-1).end = obj.speakingTimeLine[idx].end;
    }
}

modifiedObj.speakingTimeLine.sort((a, b) => (a.end == b.end ? b.start - a.start : a.end - b.end));

for (let i = 125; i < 135; i++) {
    console.log(i ,  modifiedObj.speakingTimeLine[i]);
}
console.log();
for (let i = 0; i < modifiedObj.speakingTimeLine.length - 1; i++) {
    if (modifiedObj.speakingTimeLine[i].end >= modifiedObj.speakingTimeLine[i + 1].start) {
        // fully intersect
        if (modifiedObj.speakingTimeLine[i].start >= modifiedObj.speakingTimeLine[i + 1].start) {
            modifiedObj.speakingTimeLine[i] = undefined;
            continue;
        }
        modifiedObj.speakingTimeLine[i].end = modifiedObj.speakingTimeLine[i + 1].start - 1;
    }
}

const modifiedTransObj = {};
modifiedTransObj.type = transcription.type;
modifiedTransObj.data = {
    speakerDictionary: [],
    speakerLibrary: [],
    slate: [],
};

let len2 = 0;
let idCount = 0;
const nameMap = {};

for (let len1 = 0; len1 < modifiedObj.speakingTimeLine.length; len1++) {
    if (!modifiedObj.speakingTimeLine[len1]) continue;

    const end = modifiedObj.speakingTimeLine[len1].end;
    const speakerName = modifiedObj.speakingTimeLine[len1].name;
    if (len2 >= transcription.data.slate.length) {
        break;
    }

    const speakObj = transcription.data.slate[len2];
    const paragraphObj = transcription.data.slate[len2 + 1];
    if (speakObj.time > end) continue;
    len2 += 2;
    while (len2 + 1 < transcription.data.slate.length) {
        let paragraphChild = transcription.data.slate[len2 + 1].children;
        let flag = true;
        for (let idx = 0; idx < paragraphChild.length; idx++) {
            if (Math.floor(paragraphChild[idx]?.timeStamp) <= end) {
                paragraphObj.children.push(paragraphChild[idx]);
            } else {
                flag = false;
                transcription.data.slate[len2 + 1].children = paragraphChild.slice(idx);
                break;
            }
        }
        if (flag) len2 += 2;
        else break;
    }

    speakObj.zoom = modifiedObj.speakingTimeLine[len1];

    modifiedTransObj.data.slate.push(speakObj, paragraphObj);
    let speakerId = "";
    if (nameMap[speakerName]) speakerId = nameMap[speakerName];
    else nameMap[speakerName] = speakerId = `spk_${idCount++}`;

    const speaker = { documentID: speakObj.person, speakerID: speakerId };
    modifiedTransObj.data.speakerLibrary.push(speaker);
}

const idMap = {};
for (const name in nameMap) {
    modifiedTransObj.data.speakerDictionary.push({ id: nameMap[name], name: name });
    idMap[nameMap[name]] = name;
}
// console.log(modifiedTransObj.data.speakerDictionary);

const documentIDMap = {};
for (const document of modifiedTransObj.data.speakerLibrary) {
    documentIDMap[document.documentID] = document.speakerID;
}

for (let i = 0, j = 1; i < modifiedTransObj.data.slate.length - 1; i += 2, j++) {
    if (Math.abs(i - 2 * 68) > 4) continue;
    console.log("Speaker : ", idMap[documentIDMap[modifiedTransObj.data.slate[i].person]], " " + j);
    console.log(modifiedTransObj.data.slate[i].zoom, "\n");

    let text = "";
    for (const paragraph of modifiedTransObj.data.slate[i + 1].children) {
        text += paragraph.text;
    }
    console.log(text, "\n");
}

// console.log(modifiedTransObj.data.slate.length / 2);
