import { NextResponse } from "next/server";

export async function GET() {
  const GITHUB_USERNAME = "Aikanticmaitra2980";
  const LEETCODE_USERNAME = "oEq8mbvzU6";

  try {
    // 1. Fetch GitHub REST API
    const ghRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { "User-Agent": "Nextjs-Portfolio" },
      next: { revalidate: 3600 }, // Cache response for 1 hour
    });
    const ghData = await ghRes.json();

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

    const lcRes = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: lcQuery,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: 86400 }, // Cache response for 24 hours
    });
    const lcData = await lcRes.json();

    // Extract LeetCode solved counts safely
    const submissionStats = lcData?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum || [];
    const totalSolved = submissionStats.find((s: any) => s.difficulty === "All")?.count || 0;
    const easySolved = submissionStats.find((s: any) => s.difficulty === "Easy")?.count || 0;
    const mediumSolved = submissionStats.find((s: any) => s.difficulty === "Medium")?.count || 0;
    const hardSolved = submissionStats.find((s: any) => s.difficulty === "Hard")?.count || 0;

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
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch profile stats" },
      { status: 500 }
    );
  }
}
