class RuntimeConfigService {
  constructor() {
    this.config = {
      connector: "salesforce",
      features: {
        screen_pop: true,
        click_to_call: true
      }
    };
  }

  async initialize() {
    await this.fetchConfig();
    this.logConfig();
  }

  async refresh() {
    await this.fetchConfig();
    this.logConfig(true);
    return this.config;
  }

  async fetchConfig() {
    try {
      const response = await fetch('http://localhost:8000/api/runtime-config?connector=salesforce');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      this.config = await response.json();
    } catch (error) {
      console.warn('[RuntimeConfig] Portal not reachable. Using default ENABLED configuration.');
      // If portal is not running, keep features enabled
      this.config = {
        connector: "salesforce",
        features: {
          screen_pop: true,
          click_to_call: true
        }
      };
    }
  }

  getConfig() {
    return this.config;
  }

  isFeatureEnabled(featureName) {
    return !!this.config.features?.[featureName];
  }

  logConfig(isUpdate = false) {
    if (isUpdate) {
      console.log('--------------------------------------');
      console.log('Runtime Configuration Updated');
      console.log(`Connector:${this.config.connector}`);
      console.log(`Screen Pop:${this.isFeatureEnabled('screen_pop') ? 'Enabled' : 'Disabled'}`);
      console.log(`Click To Call:${this.isFeatureEnabled('click_to_call') ? 'Enabled' : 'Disabled'}`);
      console.log('--------------------------------------');
    } else {
      console.log('[RuntimeConfig]');
      console.log(`Connector: ${this.config.connector}`);
      console.log('Features:');
      console.log(`Screen Pop: ${this.isFeatureEnabled('screen_pop') ? 'Enabled' : 'Disabled'}`);
      console.log(`Click To Call: ${this.isFeatureEnabled('click_to_call') ? 'Enabled' : 'Disabled'}`);
    }
  }
}

const runtimeConfigService = new RuntimeConfigService();
export default runtimeConfigService;
