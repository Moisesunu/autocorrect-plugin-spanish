// src/settings.ts
import { App, PluginSettingTab, Setting } from 'obsidian';
import SpanishAutocorrectPlugin from './main';

export class AutocorrectSettingTab extends PluginSettingTab {
	plugin: SpanishAutocorrectPlugin;

	constructor(app: App, plugin: SpanishAutocorrectPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		containerEl.createEl('h2', { text: 'Configuracion de Autocorrector Español' });

		containerEl.createEl('p', { text: 'Agrega pares de palabras, Ejemplo: "q" (Incorrecto) -> "que" (Correcto).' });

		let nuevoIncorrecto = '';
		let nuevoCorrecto = '';

		new Setting(containerEl)
			.setName('Añadir nueva correción')
			.setDesc('Escribe la palabra mal escrita y su correccion.')
			.addText(text => text
				.setPlaceholder('Mal (ej: xq)')
				.onChange(async (value) => {
					nuevoIncorrecto = value.trim().toLowerCase();
				}))
			.addText(text => text
				.setPlaceholder('Bien (ej: porque)')
				.onChange(async (value) => {
					nuevoCorrecto = value.trim();
				}))
			.addButton(btn => btn
				.setButtonText('Añadir')
				.setCta()
				.onClick(async () => {
					if (nuevoIncorrecto && nuevoCorrecto) {
						this.plugin.settings.correcciones[nuevoIncorrecto] = nuevoCorrecto;
						await this.plugin.saveSettings();

						nuevoIncorrecto = '';
						nuevoCorrecto = '';
						this.display();
					}
				}));

		containerEl.createEl('hr');
		containerEl.createEl('h3', { text: 'Diccionario Actual' });

		const listaCorrecciones = Object.entries(this.plugin.settings.correcciones)
			.sort((a, b) => a[0].localeCompare(b[0]));

		if (listaCorrecciones.length === 0) {
			containerEl.createEl('p', { text: 'No hay correcciones guardadas.', cls: 'setting-item-description' });
		}

		listaCorrecciones.forEach(([mal, bien]) => {
			new Setting(containerEl)
				.setName(mal)
				.setDesc(`-> ${bien}`)
				.addButton(btn => btn
					.setIcon('trash')
					.setTooltip('Eliminar correccion')
					.onClick(async () => {
						delete this.plugin.settings.correcciones[mal];
						await this.plugin.saveSettings();
						this.display();
					}));
		});
	}
}