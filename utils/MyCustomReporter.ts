import * as path from "path";
import * as fs from "fs";

import {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
  TestStep,
} from "@playwright/test/reporter";

interface StepData {
  title: string;
  category: string;
  duration: number;
  status: "passed" | "failed" | "skipped";
  screenshot?: string;
  error?: string;
  stackTrace?: string;
  startTime: string;
  consoleLogs?: string[];
  stepIndex?: number;
  videoStartTime?: number;
  videoEndTime?: number;
}

interface TestData {
  id: string;
  title: string;
  fullTitle: string;
  file: string;
  describePath: string[];
  location: string;
  duration: number;
  status: "passed" | "failed" | "skipped" | "timedOut";
  retry: number;
  screenshots: { name: string; path: string }[];
  steps: StepData[];
  video?: string;
  trace?: string;
  error?: string;
  errorStack?: string;
  tags: string[];
}

interface FileGroup {
  file: string;
  describes: Map<string, TestData[]>;
  stats: { passed: number; failed: number; skipped: number; total: number };
}

interface SuiteStats {
  total: number;
  passed: number;
  failed: number;
  skipped: number;
  flaky: number;
}

class MyCustomReporter implements Reporter {
  private testResults: TestData[] = [];
  private fileGroups: Map<string, FileGroup> = new Map();
  private suiteStats: SuiteStats = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    flaky: 0,
  };
  private config!: FullConfig;
  private startTime: Date = new Date();
  private endTime: Date = new Date();
  private outputFile: string = "custom-report/index.html";
  private runId: string = "";
  private testStepsMap: Map<string, StepData[]> = new Map();
  private testStartTimeMap: Map<string, number> = new Map();
  private testStepCounterMap: Map<string, number> = new Map();
  private testCounter: number = 0;
  private runningTests: Map<string, TestData> = new Map();
  private completedTestIds: Set<string> = new Set();

  onBegin(config: FullConfig, _suite: Suite): void {
    this.config = config;
    const now = new Date();
    this.runId = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;
    this.outputFile = `custom-report/report_${this.runId}.html`;
    this.startTime = new Date();
    const totalTests = _suite.allTests().length;

    console.log(
      "\n╔════════════════════════════════════════════════════════════════╗",
    );
    console.log("║        🎭 PLAYWRIGHT AUTOMATION - OPENCART         ║");
    console.log(
      "╠════════════════════════════════════════════════════════════════╣",
    );
    console.log(
      `║  📅 Started: ${this.startTime.toLocaleString().padEnd(47)}║`,
    );
    console.log(`║  📊 Total Tests: ${String(totalTests).padEnd(44)}║`);
    console.log(
      `║  🌐 Environment: ${(process.env.TEST_ENV || "QA").padEnd(44)}║`,
    );
    console.log(
      "╚════════════════════════════════════════════════════════════════╝\n",
    );

    this.initializeLiveReport();
  }

  private initializeLiveReport(): void {
    const reportDir = path.dirname(this.outputFile);
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }
    this.updateReportRealTime();
    console.log(`Real-time report: ${this.outputFile}`);
  }

  private updateReportRealTime(): void {
    try {
      const html = this.generateHTMLRealTime();
    } catch (err) {
      console.log("Real-time report update failed:", err);
    }
  }

  private generateHTMLRealTime(): string {
    const inProgressTests = Array.from(this.runningTests.values());
    const originalResults = this.testResults;
    this.testResults = [...originalResults, ...inProgressTests];

    let html = this.generateHTML();
    // this.testResults = originalResults;
    html = html.replace(
      '<meta charset="UTF-8">',
      '<meta charset="UTF-8">\n    <meta http-equiv="refresh" content="5">',
    );
    return html;
  }
  private generateHTML(): string {
    const browserName = this.config.projects[0]?.name || "chrome";
    const platform =
      process.platform === "darwin"
        ? "Mac"
        : process.platform === "win32"
          ? "Windows"
          : "Linux";

    return `<!DOCTYPE html>
    <html lang="en:>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Custom Playwright Report</title>
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <style>
            ${this.getStyles()}
        </style>
    </head>
    
    `;
  }
}
