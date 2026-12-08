import {
  DEFAULT_SETTINGS,
  QUESTION_PRESETS,
  type Settings,
} from "../../game/simulation/settings";

/** 设置面板：每轮题数可调 */
export function renderSettings(s: Settings): string {
  return `
    <div class="settings-modal" data-action="settings-close">
      <!-- 点空白处关闭；点面板内部不会触发，因为按钮自身带 data-action -->
      <section class="panel settings">
        <header class="chart-header">
          <div>
            <h2>练习设置</h2>
            <p class="chart-sub">按孩子的节奏调整，改完立即生效</p>
          </div>
          <button class="btn mini" data-action="settings-close">✕ 关闭</button>
        </header>

        <div class="setting-group">
          <h3>每次练习题数</h3>
          <p class="setting-note">当前：每轮 ${s.questionsPerRound} 题</p>
          <div class="chips">
            ${QUESTION_PRESETS.map(
              (v) => `
                <button class="chip ${v === s.questionsPerRound ? "on" : ""}" data-action="set-questions" data-id="${v}">
                  ${v} 题${v === DEFAULT_SETTINGS.questionsPerRound ? " ★" : ""}
                </button>`,
            ).join("")}
          </div>
        </div>

        <div class="setting-group">
          <button class="btn ghost" data-action="settings-reset">恢复默认（20 题）</button>
        </div>
      </section>
    </div>`;
}
