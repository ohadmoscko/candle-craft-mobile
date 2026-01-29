export default function Guide() {
  return (
    <div className="page-container guide-page">
      <div className="page-header">
        <h1 className="page-title">Candle Making Guide</h1>
        <p className="page-subtitle">
          Essential terms and tips for successful candle making
        </p>
      </div>

      {/* Quick Reference */}
      <section className="guide-section">
        <h2 className="section-title">Quick Reference</h2>
        
        <div className="reference-card">
          <h3 className="reference-title">Wax Types</h3>
          <dl className="reference-list">
            <dt>Soy Wax</dt>
            <dd>Natural, eco-friendly, great scent throw. Melt: 180-185°F, Pour: 120-140°F</dd>
            
            <dt>Paraffin Wax</dt>
            <dd>Traditional, excellent scent throw, vibrant colors. Melt: 180-190°F, Pour: 160-180°F</dd>
            
            <dt>Beeswax</dt>
            <dd>Natural honey scent, long burn time, minimal scent needed. Melt: 145-175°F</dd>
            
            <dt>Coconut Wax</dt>
            <dd>Eco-friendly, creamy appearance, excellent scent throw. Melt: 185°F, Pour: 125-135°F</dd>
            
            <dt>Palm Wax</dt>
            <dd>Natural crystalline finish, eco-friendly. Melt: 180-185°F, Pour: 180-185°F</dd>
            
            <dt>Gel Wax</dt>
            <dd>Transparent, great for embeds and decorations. Melt: 200-220°F</dd>
          </dl>
        </div>

        <div className="reference-card">
          <h3 className="reference-title">Fragrance Load</h3>
          <p className="reference-description">
            Percentage of fragrance oil relative to total wax weight:
          </p>
          <dl className="reference-list">
            <dt>6-8%</dt>
            <dd>Standard for most waxes (soy, paraffin, coconut)</dd>
            
            <dt>10-12%</dt>
            <dd>For strong scent throw or large spaces</dd>
            
            <dt>3-5%</dt>
            <dd>For beeswax or sensitive individuals</dd>
          </dl>
        </div>

        <div className="reference-card">
          <h3 className="reference-title">Temperature Guide</h3>
          <dl className="reference-list">
            <dt>Flash Point</dt>
            <dd>Temperature at which fragrance oil can combust (~170-180°F for most). Always add scent below this.</dd>
            
            <dt>Melt Temperature</dt>
            <dd>Temperature to fully melt wax. Varies by wax type (see above).</dd>
            
            <dt>Pour Temperature</dt>
            <dd>Temperature at which to pour wax into containers. Affects surface finish and adhesion.</dd>
            
            <dt>Cure Time</dt>
            <dd>24-48 hours minimum. Soy wax benefits from 1-2 weeks cure for optimal scent throw.</dd>
          </dl>
        </div>
      </section>

      {/* Common Measurements */}
      <section className="guide-section">
        <h2 className="section-title">Common Measurements</h2>
        
        <div className="measurement-grid">
          <div className="measurement-card">
            <h3 className="measurement-title">Container Sizes</h3>
            <table className="measurement-table">
              <thead>
                <tr>
                  <th>Ounces</th>
                  <th>Milliliters</th>
                  <th>Common Use</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>4 oz</td>
                  <td>120 ml</td>
                  <td>Travel size</td>
                </tr>
                <tr>
                  <td>8 oz</td>
                  <td>240 ml</td>
                  <td>Standard</td>
                </tr>
                <tr>
                  <td>16 oz</td>
                  <td>480 ml</td>
                  <td>Large/Statement</td>
                </tr>
                <tr>
                  <td>24 oz</td>
                  <td>710 ml</td>
                  <td>Extra Large</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="measurement-card">
            <h3 className="measurement-title">Wick Sizing</h3>
            <p className="measurement-description">
              Wick size depends on container diameter and wax type. Common sizes:
            </p>
            <ul className="measurement-list">
              <li><strong>CD-4 to CD-6:</strong> Small containers (2-2.5" diameter)</li>
              <li><strong>CD-8 to CD-10:</strong> Medium containers (2.5-3" diameter)</li>
              <li><strong>CD-12 to CD-14:</strong> Large containers (3-3.5" diameter)</li>
              <li><strong>CD-16+:</strong> Extra large containers (3.5"+ diameter)</li>
            </ul>
            <p className="measurement-note">
              Note: Always test burn your candles to ensure proper wick sizing!
            </p>
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="guide-section">
        <h2 className="section-title">Safety Tips</h2>
        <div className="alert alert-warning">
          <span className="alert-icon">⚠️</span>
          <div className="alert-content">
            <ul className="safety-list">
              <li>Never leave melting wax unattended</li>
              <li>Use a thermometer - don't guess temperatures</li>
              <li>Add fragrance oil below flash point (usually ~170°F)</li>
              <li>Work in a well-ventilated area</li>
              <li>Keep a fire extinguisher nearby</li>
              <li>Don't pour water on wax fires (use lid to smother)</li>
              <li>Allow candles to cool completely before moving</li>
              <li>Always test burn new recipes before selling/gifting</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Troubleshooting Tips */}
      <section className="guide-section">
        <h2 className="section-title">Quick Troubleshooting</h2>
        
        <div className="troubleshoot-grid">
          <div className="troubleshoot-card">
            <h3 className="troubleshoot-problem">Tunneling</h3>
            <p className="troubleshoot-cause"><strong>Cause:</strong> Wick too small</p>
            <p className="troubleshoot-fix"><strong>Fix:</strong> Use larger wick size</p>
          </div>

          <div className="troubleshoot-card">
            <h3 className="troubleshoot-problem">Sinkholes</h3>
            <p className="troubleshoot-cause"><strong>Cause:</strong> Cooling too quickly</p>
            <p className="troubleshoot-fix"><strong>Fix:</strong> Pour at lower temp, poke relief holes</p>
          </div>

          <div className="troubleshoot-card">
            <h3 className="troubleshoot-problem">Cracks</h3>
            <p className="troubleshoot-cause"><strong>Cause:</strong> Temperature shock</p>
            <p className="troubleshoot-fix"><strong>Fix:</strong> Lower pour temp, avoid drafts</p>
          </div>

          <div className="troubleshoot-card">
            <h3 className="troubleshoot-problem">Frosting (Soy)</h3>
            <p className="troubleshoot-cause"><strong>Cause:</strong> Natural crystallization</p>
            <p className="troubleshoot-fix"><strong>Fix:</strong> Normal for soy, not a defect</p>
          </div>

          <div className="troubleshoot-card">
            <h3 className="troubleshoot-problem">Wet Spots</h3>
            <p className="troubleshoot-cause"><strong>Cause:</strong> Poor adhesion to glass</p>
            <p className="troubleshoot-fix"><strong>Fix:</strong> Pour at higher temp, preheat jars</p>
          </div>

          <div className="troubleshoot-card">
            <h3 className="troubleshoot-problem">Sweating</h3>
            <p className="troubleshoot-cause"><strong>Cause:</strong> Too much fragrance or temperature changes</p>
            <p className="troubleshoot-fix"><strong>Fix:</strong> Reduce fragrance load to 6-8%</p>
          </div>
        </div>
      </section>

      {/* Pro Tips */}
      <section className="guide-section">
        <h2 className="section-title">Pro Tips</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">💡</div>
            <p className="tip-text">
              <strong>First Burn:</strong> Always burn candles until wax melts to the edges (full melt pool) on first use. This prevents tunneling.
            </p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">💡</div>
            <p className="tip-text">
              <strong>Cure Time:</strong> Soy candles benefit from 1-2 week cure time for maximum scent throw.
            </p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">💡</div>
            <p className="tip-text">
              <strong>Testing:</strong> Always make test batches before scaling up. Every combination of wax, scent, and container is unique.
            </p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">💡</div>
            <p className="tip-text">
              <strong>Labels:</strong> Include wax type, scent name, and burn time on labels for customers or personal reference.
            </p>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="guide-section">
        <h2 className="section-title">Additional Resources</h2>
        <p className="section-description">
          For more detailed information, consider these resources:
        </p>
        <ul className="resources-list">
          <li>National Candle Association - Safety guidelines and industry standards</li>
          <li>Candlescience - Comprehensive wax and fragrance guides</li>
          <li>The Flaming Candle - Wick sizing charts and calculators</li>
          <li>Local candle making classes - Hands-on learning</li>
        </ul>
      </section>
    </div>
  );
}
