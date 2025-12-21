// src/corrector.ts
import { Editor, MarkdownView, App } from 'obsidian';
import { AutocorrectSettings } from './interfaces';

export class CorrectorEngine {
    private app: App;
    private settings: AutocorrectSettings;

    constructor(app: App, settings: AutocorrectSettings) {
        this.app = app;
        this.settings = settings;
    }

    // Actualiza los ajustes cuando el usuario los cambia en la UI
    public updateSettings(newSettings: AutocorrectSettings) {
        this.settings = newSettings;
    }

    // Manejador del evento de teclado
    public handleKeyup = (evt: KeyboardEvent) => {
        const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
        if (!activeView) return;

        if (this.esDelimitador(evt.key)) {
            this.corregirUltimaPalabra(activeView.editor);
        }
    };

    private esDelimitador(key: string): boolean {
        // Incluimos espacio, enter y puntuacion comun
        return [' ', 'Enter', '.', ',', ';', ':', '!', '?', ')', ']'].includes(key);
    }

    private corregirUltimaPalabra(editor: Editor) {
        const cursor = editor.getCursor();
        const lineaActual = cursor.line;
        const textoLinea = editor.getLine(lineaActual);

        // Cortamos hasta el cursor para analizar solo lo escrito recientemente
        const textoHastaCursor = textoLinea.slice(0, cursor.ch);

        // Regex: Busca la ultima palabra (letras y acentos) antes de un posibles signo de puntuacion y el final
        const regexUltimaPalabra = /([a-zA-ZñÑáéíóúÁÉÍÓÚüÜ]+)(\s[.,;!?:)\]]?)$/;
        const match = textoHastaCursor.match(regexUltimaPalabra);

        if (match && match[1]) {
            const palabraEscrita = match[1]; // La palabra capturada (ej: "Bida")
            const puntuacion = match[2] || '';
            const palabraKey = palabraEscrita.toLowerCase();

            if (this.settings.correcciones.hasOwnProperty(palabraKey)) {
                const correccionBase = this.settings.correcciones[palabraKey];
                if (!correccionBase) return;
                const correccionFinal = this.preservarMayuscula(palabraEscrita, correccionBase);

                const longitudReemplazo = palabraEscrita.length;

                const offsetPuntuacion = puntuacion.length;
                const inicioChar = cursor.ch - longitudReemplazo - offsetPuntuacion;

                if (inicioChar < 0) return;

                const startPos = { line: lineaActual, ch: inicioChar };
                const endPos = { line: lineaActual, ch: cursor.ch - offsetPuntuacion };

                editor.replaceRange(correccionFinal, startPos, endPos);
            }
        }
    }

    private preservarMayuscula(original: string, correccion: string): string {
        if (original === original.toUpperCase() && original.length > 1) {
            return correccion.toUpperCase();
        }
        if (original.length > 0 && original[0] === original[0]?.toUpperCase()) {
            return correccion.charAt(0).toUpperCase() + correccion.slice(1);
        }
        return correccion;
    }
}