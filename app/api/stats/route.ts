export const dynamic = "force-static";
import { NextResponse } from "next/server";

type SubmissionStat = { difficulty: string; count: number };
type LeetCodeData = {
  data?: {
    matchedUser?: {
      submitStatsGlobal?: {
        acSubmissionNum?: SubmissionStat[];
      };
    };
  };
};
type CodeforcesData = {
  status?: string;
  result?: Array<{
    handle?: string;
    rating?: number;
    rank?: string;
    maxRating?: number;
    maxRank?: string;
  }>;
};
type HackerRankBadge = {
  badge_name?: string;
  name?: string;
  stars?: number;
};
type HackerRankProfile = {
  username?: string;
  country?: string;
};

export async function GET() {
  const GITHUB_USERNAME = "Red-1610";
  const LEETCODE_USERNAME = "AikanticRED616";
  const CODEFORCES_USERNAME = "aikantic_2980";
  const HACKERRANK_USERNAME = "Aikantic2980";

  const fetchJson = async <T>(url: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(url, {
      ...init,
      next: { revalidate: 86400 },
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json() as Promise<T>;
  };

  try {
    // 1. Fetch GitHub REST API
    const ghData = await fetchJson<{ public_repos?: number; followers?: number }>(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { "User-Agent": "Nextjs-Portfolio" },
    }).catch(() => ({ public_repos: 0, followers: 0 }));

    // 2. Fetch LeetCode GraphQL API
    const lcQuery = `
      query userProblemsSolved($username: String!) {
        matchedUser(username: $username) {
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
            }
          }
        }
      }
    `;

    const lcData = await fetchJson<LeetCodeData>("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: lcQuery,
        variables: { username: LEETCODE_USERNAME },
      }),
    }).catch(() => null);

    // Extract LeetCode solved counts safely
    const submissionStats =
      lcData?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum || [];
    const totalSolved =
      submissionStats.find((stat) => stat.difficulty === "All")?.count || 0;
    const easySolved =
      submissionStats.find((stat) => stat.difficulty === "Easy")?.count || 0;
    const mediumSolved =
      submissionStats.find((stat) => stat.difficulty === "Medium")?.count || 0;
    const hardSolved =
      submissionStats.find((stat) => stat.difficulty === "Hard")?.count || 0;

    // 3. Fetch Codeforces profile data
    const cfData = await fetchJson<CodeforcesData>(
      `https://codeforces.com/api/user.info?handles=${encodeURIComponent(CODEFORCES_USERNAME)}`
    ).catch(() => null);
    const cfUser = cfData?.status === "OK" ? cfData?.result?.[0] : null;

    // 4. Fetch HackerRank profile and badge data
    const hrProfileData = await fetchJson<
      HackerRankProfile & {
      model?: HackerRankProfile;
      data?: HackerRankProfile;
      }
    >(
      `https://www.hackerrank.com/rest/hackers/${encodeURIComponent(HACKERRANK_USERNAME)}/profile`
    ).catch(() => null);
    const hrBadgesData = await fetchJson<{
      models?: HackerRankBadge[];
      data?: HackerRankBadge[];
    }>(
      `https://www.hackerrank.com/rest/hackers/${encodeURIComponent(HACKERRANK_USERNAME)}/badges`
    ).catch(() => null);
    const hrProfile = hrProfileData?.model || hrProfileData?.data || hrProfileData;
    const hrBadges =
      hrBadgesData?.models ||
      hrBadgesData?.data ||
      (Array.isArray(hrBadgesData) ? hrBadgesData : []);

    return NextResponse.json({
      github: {
        publicRepos: ghData.public_repos || 0,
        followers: ghData.followers || 0,
      },
      leetcode: {
        totalSolved,
        easySolved,
        mediumSolved,
        hardSolved,
      },
      codeforces: {
        handle: cfUser?.handle || CODEFORCES_USERNAME,
        rating: cfUser?.rating || 0,
        rank: cfUser?.rank || "unrated",
        maxRating: cfUser?.maxRating || 0,
        maxRank: cfUser?.maxRank || "unrated",
      },
      hackerrank: {
        username: hrProfile?.username || HACKERRANK_USERNAME,
        country: hrProfile?.country || "",
        badges: hrBadges.map((badge) => ({
          name: badge.badge_name || badge.name || "",
          stars: badge.stars || 0,
        })),
        totalBadges: hrBadges.length,
        totalStars: hrBadges.reduce(
          (total: number, badge) => total + (Number(badge.stars) || 0),
          0
        ),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch profile stats" },
      { status: 500 }
    );
  }
}
