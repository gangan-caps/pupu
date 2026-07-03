function VisionDescPage() {
  return (
    <div className="vision-desc-page">
      {/* 图片 Caption 描述 */}
      <section className="vd-block image-caption-block">
        <div className="vd-block-header">
          <div>
            <span className="vd-number">01</span>
            <h2>图片 Caption 描述</h2>
            <em>IMAGE CAPTIONING</em>
          </div>
          <p>
            通过对图像内容的理解与分析，自动生成自然语言描述，提升模型对图像整体语义的理解能力。
          </p>
        </div>

        <div className="image-caption-grid">
          {/* 左侧输入图片与输出 */}
          <div className="vd-left-column">
            <div className="vd-image-panel">
              <div className="panel-title">
                <span>输入图片</span>
                <em>INPUT IMAGE</em>
              </div>
              <img src="/images/vision-desc/1.png" alt="输入图片" />
            </div>

            <div className="vd-output-panel">
              <div className="panel-title">
                <span>示例输出</span>
                <em>OUTPUT EXAMPLE</em>
              </div>

              <div className="image-output-content">
                <img src="/images/vision-desc/2.png" alt="示例缩略图" />

                <div className="output-table">
                  <div className="output-row">
                    <strong>主题描述：</strong>
                    <p>一只柯基犬戴着厨师帽，穿着围裙，在厨房里用锅铲翻炒蔬菜。</p>
                  </div>
                  <div className="output-row">
                    <strong>修饰词：</strong>
                    <p>色彩丰富、温馨、可爱、生活气息、开心的表情。</p>
                  </div>
                  <div className="output-row">
                    <strong>细节补充：</strong>
                    <p>厨房环境明亮，桌上摆放着新鲜食材，背景有今日菜单。</p>
                  </div>
                  <div className="output-row">
                    <strong>风格形式：</strong>
                    <p>摄影写实风格，高清，温暖日常生活场景。</p>
                  </div>
                </div>
              </div>

              <div className="complete-caption">
                <span>AI</span>
                <p>
                  一只柯基犬戴着厨师帽，穿着围裙，在厨房里用锅铲翻炒蔬菜。
                  厨房环境温馨明亮，桌上摆放着新鲜的蔬菜和食材，背景黑板上写着今日菜单。
                  画面充满生活气息与治愈感，整体风格清晰、可爱且富有亲和力。
                </p>
              </div>
            </div>
          </div>

          {/* 右侧说明与标签流程 */}
          <div className="vd-right-column">
            <div className="vd-info-panel">
              <h3>一、什么是图片 Caption 描述？</h3>
              <p>
                图片 Caption 描述是指 AI 根据图片内容，自动生成自然语言文本的能力，
                用于理解图片的整体语义和关键信息。
              </p>

              <div className="caption-purpose-flow">
                <div className="purpose-item">
                  <div className="purpose-icon">◎</div>
                  <strong>1. 目标</strong>
                  <p>增强模型对图像内容的理解能力。</p>
                </div>
                <div className="purpose-arrow">→</div>
                <div className="purpose-item">
                  <div className="purpose-icon">▤</div>
                  <strong>2. 规则</strong>
                  <p>通过标签和细节描述，让图像语义更清晰。</p>
                </div>
                <div className="purpose-arrow">→</div>
                <div className="purpose-item">
                  <div className="purpose-icon">▧</div>
                  <strong>3. 结果</strong>
                  <p>提升生成描述的一致性和整体质量。</p>
                </div>
              </div>
            </div>

            <div className="vd-info-panel">
              <h3>二、标签流程</h3>
              <p className="sub-title">1. 标签挂载</p>

              <div className="tag-grid">
                <div className="tag-box">
                  <strong>色调</strong>
                  <span>暖色调</span>
                  <span>冷色调</span>
                  <span>低饱和度</span>
                  <span>高饱和度</span>
                </div>
                <div className="tag-box">
                  <strong>角度</strong>
                  <span>平拍</span>
                  <span>仰拍</span>
                  <span>俯拍</span>
                  <span>其他</span>
                </div>
                <div className="tag-box">
                  <strong>构图</strong>
                  <span>对称构图</span>
                  <span>三分构图</span>
                  <span>中心构图</span>
                  <span>曲线构图</span>
                </div>
                <div className="tag-box">
                  <strong>景别</strong>
                  <span>大全景</span>
                  <span>远景</span>
                  <span>全景</span>
                  <span>近景</span>
                </div>
                <div className="tag-box">
                  <strong>光影</strong>
                  <span>自然光</span>
                  <span>人造光</span>
                  <span>硬光</span>
                  <span>软光</span>
                </div>
                <div className="tag-box">
                  <strong>焦距</strong>
                  <span>&lt; 24mm</span>
                  <span>24mm-35mm</span>
                  <span>35mm-50mm</span>
                  <span>50mm-135mm</span>
                </div>
              </div>

              <div className="caption-formula">
                <strong>2. 图片描述</strong>
                <p>
                  完整描述图片内容，主要从画面内容、画面属性、艺术风格、专业维度进行描述，
                  通过结构化输出提高描述质量。
                </p>
                <div>[主题描述] + [修饰词] + [细节补充] + [风格/艺术形式]</div>
              </div>

              <div className="caption-formula">
                <strong>3. 提效方法</strong>
                <p>
                  可以将规则文档写入提示词，让模型根据输入图片输出相应描述，
                  也可以做成自动化工作流，提高标注效率。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 视频 Caption 描述 */}
      <section className="vd-block video-caption-block">
        <div className="vd-block-header">
          <div>
            <span className="vd-number">02</span>
            <h2>视频 Caption 描述</h2>
            <em>VIDEO CAPTIONING</em>
          </div>
          <p>
            通过对视频内容的理解与分析，自动生成自然语言描述，提升模型对视频整体语义与时序关系的理解能力。
          </p>
        </div>

        <div className="video-caption-grid">
          {/* 左侧视频说明 */}
          <div className="video-left">
            <div className="vd-info-panel">
              <h3>一、什么是视频 Caption 描述？</h3>
              <p>
                视频 Caption 描述是指 AI 根据视频内容，自动生成自然语言文本的能力，
                用于理解视频的整体语义、关键动作、场景变化与时间信息。
              </p>

              <div className="caption-purpose-flow">
                <div className="purpose-item">
                  <div className="purpose-icon">◎</div>
                  <strong>1. 目标</strong>
                  <p>增强模型对视频内容的理解能力。</p>
                </div>
                <div className="purpose-arrow">→</div>
                <div className="purpose-item">
                  <div className="purpose-icon">▤</div>
                  <strong>2. 规则</strong>
                  <p>通过视频添加标签和详细描述，形成训练数据。</p>
                </div>
                <div className="purpose-arrow">→</div>
                <div className="purpose-item">
                  <div className="purpose-icon">▧</div>
                  <strong>3. 结果</strong>
                  <p>提升生成视频的一致性和整体质量。</p>
                </div>
              </div>
            </div>

            <div className="vd-info-panel">
              <h3>三、视频描述</h3>
              <div className="red-formula">
                [主题描述] + [修饰词] + [镜头运动] + [细节补充]
              </div>

              <div className="timeline-layout">
                <div className="timeline-list">
                  <div className="timeline-item">
                    <img src="/images/vision-desc/3.png" alt="视频帧1" />
                    <div>
                      <strong>00:00-00:02</strong>
                      <p>阴暗的远古遗迹，残破石柱与浓雾营造神秘氛围。</p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <img src="/images/vision-desc/4.png" alt="视频帧2" />
                    <div>
                      <strong>00:02-00:04</strong>
                      <p>两位神话人物对峙，金色光源在画面中央升起。</p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <img src="/images/vision-desc/5.png" alt="视频帧3" />
                    <div>
                      <strong>00:04-00:06</strong>
                      <p>金箍棒贯穿云层，光芒逐渐增强，镜头快速推进。</p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <img src="/images/vision-desc/6.png" alt="视频帧4" />
                    <div>
                      <strong>00:06-00:08</strong>
                      <p>双方展开激烈战斗，火焰与粒子特效交织。</p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <img src="/images/vision-desc/7.png" alt="视频帧5" />
                    <div>
                      <strong>00:08-00:10</strong>
                      <p>金色书法"大圣"出现，画面以史诗感收束。</p>
                    </div>
                  </div>
                </div>

                <div className="ai-caption-output">
                  <h4>AI Caption 输出</h4>
                  <p>
                    视频展示了一场史诗级东方神话战斗场景。开场为黑暗遗迹，
                    浓雾与残破石柱营造出压迫氛围。随后两位角色在云层中对峙，
                    金箍棒出现并引发强烈战斗。画面以暗黑国风为主，
                    配合火焰、烟雾与粒子特效，镜头快速切换，呈现出紧张激烈的视觉节奏。
                  </p>

                  <div className="caption-keywords">
                    <span>东方神话</span>
                    <span>史诗战斗</span>
                    <span>暗黑国风</span>
                    <span>孙悟空</span>
                    <span>二郎神</span>
                    <span>金箍棒</span>
                    <span>火焰特效</span>
                    <span>云海</span>
                    <span>大圣字幕</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧标签与示例输出 */}
          <div className="video-right">
            <div className="vd-info-panel">
              <h3>二、标签流程</h3>
              <p className="sub-title">1. 标签挂载</p>

              <div className="tag-grid video-tag-grid">
                <div className="tag-box">
                  <strong>色调</strong>
                  <span>暖色调</span>
                  <span>冷色调</span>
                  <span>低饱和度</span>
                  <span>高饱和度</span>
                </div>
                <div className="tag-box">
                  <strong>角度</strong>
                  <span>平拍</span>
                  <span>仰拍</span>
                  <span>俯拍</span>
                  <span>其他</span>
                </div>
                <div className="tag-box">
                  <strong>构图</strong>
                  <span>对称构图</span>
                  <span>三分构图</span>
                  <span>中心构图</span>
                  <span>水平构图</span>
                </div>
                <div className="tag-box">
                  <strong>景别</strong>
                  <span>大远景</span>
                  <span>远景</span>
                  <span>全景</span>
                  <span>近景</span>
                </div>
                <div className="tag-box">
                  <strong>光影</strong>
                  <span>自然光</span>
                  <span>火焰光</span>
                  <span>体积光</span>
                  <span>逆光</span>
                </div>
                <div className="tag-box">
                  <strong>镜头移动</strong>
                  <span>固定镜头</span>
                  <span>推进</span>
                  <span>摇摄</span>
                  <span>快速切换</span>
                </div>
              </div>
            </div>

            <div className="vd-info-panel">
              <h3>四、示例输出</h3>

              <div className="video-preview-card">
                <video src="/images/vision-desc/3.mp4" controls preload="metadata" />
                <div className="fake-video-control">
                  <span>▶</span>
                  <div className="progress">
                    <i></i>
                  </div>
                  <em>00:06 / 00:10</em>
                </div>
              </div>

              <div className="video-tags-side">
                <div><strong>构图</strong><span>电影构图</span></div>
                <div><strong>景别</strong><span>近景 / 中景</span></div>
                <div><strong>光影</strong><span>火焰光 + 体积光</span></div>
                <div><strong>镜头移动</strong><span>推进 + 摇摄 + 快速切换</span></div>
              </div>

              <div className="video-desc-text">
                <h4>画面描述：</h4>
                <p>
                  视频展示了一场史诗级东方神话战斗场景。开场为黑暗遗迹，
                  火焰与烟雾弥漫，随后孙悟空与二郎神在云层中对峙，
                  金箍棒出现并引发激烈战斗。画面以暗黑国风为主，
                  镜头快速切换，最终以金色书法"大圣"字幕收尾。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 提效方法 */}
        <div className="vd-info-panel efficiency-panel">
          <h3>五、提效方法</h3>

          <div className="efficiency-flow">
            <div className="efficiency-item">
              <div>▣</div>
              <strong>视频输入</strong>
              <span>导入视频文件</span>
            </div>

            <em>→</em>

            <div className="efficiency-item">
              <div>⌖</div>
              <strong>抽帧处理</strong>
              <span>提取关键帧</span>
            </div>

            <em>→</em>

            <div className="efficiency-item">
              <div>▤</div>
              <strong>关键帧描述</strong>
              <span>生成关键帧描述</span>
            </div>

            <em>→</em>

            <div className="efficiency-item">
              <div>⌁</div>
              <strong>时序整合</strong>
              <span>整合时序信息</span>
            </div>

            <em>→</em>

            <div className="efficiency-item">
              <div>☑</div>
              <strong>输出描述</strong>
              <span>生成完整视频描述</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default VisionDescPage
