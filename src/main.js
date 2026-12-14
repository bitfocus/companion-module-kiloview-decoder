const { InstanceBase, runEntrypoint } = require('@companion-module/base')
const upgrades = require('./upgrades')

const config = require('./config')
const actions = require('./actions')
const feedbacks = require('./feedbacks')
const variables = require('./variables')
const presets = require('./presets')
const api = require('./api')
const constants = require('./constants')
const choiceHelpers = require('./choiceHelpers')

class KiloviewDecoderInstance extends InstanceBase {
	constructor(internal) {
		super(internal)

		Object.assign(this, {
			...config,
			...actions,
			...feedbacks,
			...variables,
			...presets,
			...api,
			...constants,
			...choiceHelpers,
		})
	}

	async init(config) {
		this.configUpdated(config)
	}

	async destroy() {
		clearInterval(this.INTERVAL)
		clearInterval(this.INTERVAL_SOURCES)
		clearTimeout(this.RECONNECT_INTERVAL)
	}

	async configUpdated(config) {
		this.config = config

		this.initActions()
		this.initFeedbacks()
		this.initVariables()
		this.initPresets()

		this.initConnection()
	}
}

runEntrypoint(KiloviewDecoderInstance, upgrades)
