// src/main.ts
import { Plugin } from 'obsidian';
import { AutocorrectSettings, DEFAULT_SETTINGS } from './interfaces';
import { AutocorrectSettingTab } from './settings';
import { CorrectorEngine } from './corrector';

export default class SpanishAutocorrectPlugin extends Plugin {
	settings: AutocorrectSettings;
	correctorEngine: CorrectorEngine;

	async onload() {
		console.log('Cargando Autocorrector Español...');

		await this.loadSettings();

		this.correctorEngine = new CorrectorEngine(this.app, this.settings);

		this.registerDomEvent(document, 'keyup', this.correctorEngine.handleKeyup);

		this.addSettingTab(new AutocorrectSettingTab(this.app, this));
	}

	async onunload() {
		console.log('Descargando Autocorrector Español...');
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
		if (this.correctorEngine) {
			this.correctorEngine.updateSettings(this.settings);
		}
	}
}