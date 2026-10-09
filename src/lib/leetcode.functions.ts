import { createServerFn } from "@tanstack/react-start";

/**
 * Fetches public LeetCode profile stats through LeetCode's GraphQL endpoint.
 * Runs on the server so the browser never talks to leetcode.com directly
 * (avoids CORS and keeps the request shape in one place). No API key needed.
 */

export type RecentSubmission = {
  id: string;
  title: string;
  titleSlug: string;
  timestamp: string;
};

export type LeetCodeStats = {
  username: string;
  avatarUrl: string | null;
  realName: string | null;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  totalSubmissions: number;
  acceptanceRate: number;
  ranking: number | null;
  contestRating: number | null;
  contestRanking: number | null;
  contestsAttended: number | null;
  recentSubmissions: RecentSubmission[];
  submissionCalendar: Record<string, number>;
  streakDays: number;
  isFallback?: boolean;
};

const QUERY = `
  query portfolioDetailedStats($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
        userAvatar
        realName
        aboutMe
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      submissionCalendar
    }
    userContestRanking(username: $username) {
      rating
      globalRanking
      attendedContestsCount
    }
    allQuestionsCount {
      difficulty
      count
    }
    recentAcSubmissionList(username: $username, limit: 8) {
      id
      title
      titleSlug
      timestamp
    }
  }
`;

type AcNum = { difficulty: string; count: number; submissions: number };
type QCount = { difficulty: string; count: number };

// Curated reliable baseline for Jas22wanty if network or LeetCode rate limit blocks live fetch
const FALLBACK_STATS: LeetCodeStats = {
  username: "Jas22wanty",
  avatarUrl: "https://assets.leetcode.com/users/Jas22wanty/avatar_1781104309.png",
  realName: "Jas22wanty",
  totalSolved: 23,
  totalQuestions: 4055,
  easySolved: 23,
  easyTotal: 965,
  mediumSolved: 0,
  mediumTotal: 2115,
  hardSolved: 0,
  hardTotal: 975,
  totalSubmissions: 34,
  acceptanceRate: 67.6,
  ranking: 4205968,
  contestRating: null,
  contestRanking: null,
  contestsAttended: null,
  recentSubmissions: [
    { id: "2126346838", title: "Valid Palindrome", titleSlug: "valid-palindrome", timestamp: "1788194436" },
    { id: "2121377509", title: "Two Sum", titleSlug: "two-sum", timestamp: "1787794572" },
    { id: "2118593023", title: "Minimum Depth of Binary Tree", titleSlug: "minimum-depth-of-binary-tree", timestamp: "1787584664" },
    { id: "2118479485", title: "Reverse Linked List", titleSlug: "reverse-linked-list", timestamp: "1787578796" },
    { id: "2117363769", title: "Two Sum", titleSlug: "two-sum", timestamp: "1787490636" },
    { id: "2117314026", title: "Find Numbers with Even Number of Digits", titleSlug: "find-numbers-with-even-number-of-digits", timestamp: "1787487357" },
    { id: "2117299055", title: "Concatenation of Array", titleSlug: "concatenation-of-array", timestamp: "1787486321" },
    { id: "2117085873", title: "Shuffle the Array", titleSlug: "shuffle-the-array", timestamp: "1787471421" },
  ],
  submissionCalendar: {
    "1781740800": 17,
    "1782000000": 12,
    "1782086400": 5,
    "1782432000": 5,
    "1785110400": 3,
    "1785283200": 5,
    "1785369600": 3,
    "1785456000": 2,
    "1785542400": 2,
    "1785888000": 1,
    "1786579200": 1,
    "1786665600": 2,
    "1786752000": 11,
    "1787011200": 1,
    "1787270400": 1,
    "1787356800": 5,
    "1787443200": 5,
    "1787529600": 2,
    "1787702400": 2,
    "1787788800": 1,
    "1788134400": 1,
  },
  streakDays: 4,
  isFallback: true,
};

export const getLeetCodeStats = createServerFn({ method: "GET" })
  .validator((data: { username: string }) => {
    if (!data?.username || !/^[\w.-]{1,40}$/.test(data.username)) {
      throw new Error("Invalid LeetCode username");
    }
    return data;
  })
  .handler(async ({ data }): Promise<LeetCodeStats> => {
    try {
      const res = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          referer: `https://leetcode.com/u/${data.username}/`,
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",
        },
        body: JSON.stringify({ query: QUERY, variables: { username: data.username } }),
      });

      if (!res.ok) {
        console.warn(`LeetCode API status ${res.status}, using curated fallback for ${data.username}`);
        return { ...FALLBACK_STATS, username: data.username };
      }

      const json = (await res.json()) as {
        data?: {
          matchedUser?: {
            username: string;
            profile?: {
              ranking?: number | null;
              userAvatar?: string | null;
              realName?: string | null;
            } | null;
            submitStatsGlobal?: { acSubmissionNum?: AcNum[] } | null;
            submissionCalendar?: string | null;
          } | null;
          userContestRanking?: {
            rating?: number | null;
            globalRanking?: number | null;
            attendedContestsCount?: number | null;
          } | null;
          allQuestionsCount?: QCount[] | null;
          recentAcSubmissionList?: RecentSubmission[] | null;
        };
        errors?: { message: string }[];
      };

      if (json.errors?.length || !json.data?.matchedUser) {
        console.warn(`LeetCode query errors or user not found, using fallback:`, json.errors);
        return { ...FALLBACK_STATS, username: data.username };
      }

      const user = json.data.matchedUser;
      const buckets = user.submitStatsGlobal?.acSubmissionNum ?? [];
      const qTotals = json.data.allQuestionsCount ?? [];

      const getCount = (diff: string) => buckets.find((b) => b.difficulty === diff)?.count ?? 0;
      const getSubmissions = (diff: string) => buckets.find((b) => b.difficulty === diff)?.submissions ?? 0;
      const getTotal = (diff: string) => qTotals.find((q) => q.difficulty === diff)?.count ?? 0;

      const totalSolved = getCount("All");
      const easySolved = getCount("Easy");
      const mediumSolved = getCount("Medium");
      const hardSolved = getCount("Hard");

      const totalSubs = getSubmissions("All");
      const acceptanceRate = totalSubs > 0 ? Number(((totalSolved / totalSubs) * 100).toFixed(1)) : 0;

      let calendar: Record<string, number> = {};
      try {
        if (user.submissionCalendar) {
          calendar = JSON.parse(user.submissionCalendar);
        }
      } catch {
        calendar = {};
      }

      // Calculate recent active days count
      const activeDaysCount = Object.keys(calendar).length;

      const contest = json.data.userContestRanking ?? null;

      return {
        username: user.username,
        avatarUrl: user.profile?.userAvatar ?? null,
        realName: user.profile?.realName ?? user.username,
        totalSolved,
        totalQuestions: getTotal("All") || 4055,
        easySolved,
        easyTotal: getTotal("Easy") || 965,
        mediumSolved,
        mediumTotal: getTotal("Medium") || 2115,
        hardSolved,
        hardTotal: getTotal("Hard") || 975,
        totalSubmissions: totalSubs,
        acceptanceRate,
        ranking: user.profile?.ranking ?? null,
        contestRating: contest?.rating != null ? Math.round(contest.rating) : null,
        contestRanking: contest?.globalRanking ?? null,
        contestsAttended: contest?.attendedContestsCount ?? null,
        recentSubmissions: json.data.recentAcSubmissionList ?? [],
        submissionCalendar: calendar,
        streakDays: Math.min(activeDaysCount, 30),
        isFallback: false,
      };
    } catch (err) {
      console.warn("LeetCode fetch error, using resilient fallback:", err);
      return { ...FALLBACK_STATS, username: data.username };
    }
  });
