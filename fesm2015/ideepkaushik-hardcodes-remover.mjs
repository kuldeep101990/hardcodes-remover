import * as i0 from '@angular/core';
import { Injectable, Component, NgModule } from '@angular/core';
import * as i1 from '@angular/common';
import { CommonModule } from '@angular/common';
import * as Prism from 'prismjs';
import 'prismjs/components/prism-typescript.min.js';

class HardcodesRemoverService {
    constructor() { }
}
HardcodesRemoverService.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
HardcodesRemoverService.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverService, providedIn: 'root' });
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root'
                }]
        }], ctorParameters: function () { return []; } });

class HardcodesRemoverComponent {
    constructor() { }
    ngOnInit() {
    }
}
HardcodesRemoverComponent.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
HardcodesRemoverComponent.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "14.3.0", type: HardcodesRemoverComponent, selector: "lib-hardcodesRemover", ngImport: i0, template: `
    <p>
      hardcodes-remover works!
    </p>
  `, isInline: true });
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverComponent, decorators: [{
            type: Component,
            args: [{ selector: 'lib-hardcodesRemover', template: `
    <p>
      hardcodes-remover works!
    </p>
  ` }]
        }], ctorParameters: function () { return []; } });

class DoitComponent {
    constructor() {
        this.variablesMap = new Map();
        this.variablePrefix = 'readonly';
        this.blocksShow = false;
    }
    ngAfterViewChecked() {
        Prism.highlightAll();
    }
    ngOnInit() { }
    // Handles the file selection from the user
    onFileSelected(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                this.fileContent = reader.result;
                this.blocksShow = true;
            };
            reader.readAsText(file);
        }
    }
    // Method to process the selected file
    processFile() {
        if (this.fileContent) {
            const updatedContent = this.convertHardcodedText(this.fileContent);
            console.log(updatedContent);
            this.outputText = updatedContent;
        }
    }
    // Method to convert hardcoded text into variable names
    convertHardcodedText(fileContent) {
        const regex = /(['"])(.*?)\1/g;
        let match;
        let fileContentToProcess = fileContent.split('OnInit {')[1];
        let updatedContent = fileContentToProcess;
        while ((match = regex.exec(fileContentToProcess)) !== null) {
            const hardcodedText = match[2].trim(); // Trim leading/trailing spaces
            if (!hardcodedText || /^[^a-zA-Z0-9]+$/.test(hardcodedText)) {
                continue;
            }
            const variableName = this.createVariableName(match[2]);
            // Add the variable if not already present
            if (!this.variablesMap.has(variableName)) {
                this.variablesMap.set(variableName, match[2]);
            }
            // Escape special characters for replacement
            const escapedText = match[2].replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
            updatedContent = updatedContent.replace(new RegExp(`(['"])${escapedText}\\1`, 'g'), `this.${variableName}`);
        }
        // Generate variable declarations
        let variableDeclarations = '';
        this.variablesMap.forEach((value, key) => {
            variableDeclarations += `${this.variablePrefix} ${key}: '${value}';\n`;
        });
        updatedContent = `${fileContent.split('OnInit {')[0]} OnInit { \n ${variableDeclarations}\n${updatedContent}`;
        return updatedContent;
    }
    // Create a valid variable name from hardcoded text
    createVariableName(hardcodedText) {
        return (hardcodedText
            .replace(/[^a-zA-Z0-9]/g, '_') // Replace any non-alphanumeric character with '_'
            .replace(/_{2,}/g, '_') // Replace multiple underscores with a single '_'
            .replace(/^_|_$/g, '') + // Remove leading/trailing underscores
            'Var');
    }
    // Method to copy text to clipboard
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'), (err) => console.error('Could not copy text: ', err));
    }
}
DoitComponent.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: DoitComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
DoitComponent.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "14.3.0", type: DoitComponent, selector: "app-doit", ngImport: i0, template: "<div class=\"code-block\">\n    <input type=\"file\" (change)=\"onFileSelected($event)\" />\n    <button (click)=\"processFile()\">Replace hardcodes with variables</button>\n    </div>\n    \n    <div class=\"code-container\" *ngIf=\"blocksShow\">\n        <div class=\"code-block\">\n          <button (click)=\"copyToClipboard(fileContent)\">Copy</button>\n          <pre><code class=\"language-typescript\">{{fileContent}}</code></pre>\n        </div>\n        <div class=\"code-block\">\n          <button (click)=\"copyToClipboard(outputText)\">Copy</button>\n          <pre><code class=\"language-typescript\">{{outputText}}</code></pre>\n        </div>\n      </div>\n      ", styles: ["@import\"~prismjs/themes/prism.css\";.code-container{display:flex;gap:20px}.code-block{flex:1;position:relative;overflow:auto;max-height:400px;padding:10px;background-color:#f5f5f5;border:1px solid #ddd;border-radius:5px}.code-block button{position:absolute;top:10px;right:1px;background-color:#4caf50;color:#fff;border:none;padding:5px 10px;border-radius:3px;cursor:pointer;font-size:.9em}.code-block input{top:10px;background-color:#4caf50;color:#fff;border:none;padding:5px 10px;border-radius:3px;cursor:pointer;font-size:.9em}.code-block button:hover{background-color:#45a049}.highlight-insert{background-color:#d4f1d4}.highlight-delete{background-color:#f8d7da}\n"], dependencies: [{ kind: "directive", type: i1.NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }] });
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: DoitComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-doit', template: "<div class=\"code-block\">\n    <input type=\"file\" (change)=\"onFileSelected($event)\" />\n    <button (click)=\"processFile()\">Replace hardcodes with variables</button>\n    </div>\n    \n    <div class=\"code-container\" *ngIf=\"blocksShow\">\n        <div class=\"code-block\">\n          <button (click)=\"copyToClipboard(fileContent)\">Copy</button>\n          <pre><code class=\"language-typescript\">{{fileContent}}</code></pre>\n        </div>\n        <div class=\"code-block\">\n          <button (click)=\"copyToClipboard(outputText)\">Copy</button>\n          <pre><code class=\"language-typescript\">{{outputText}}</code></pre>\n        </div>\n      </div>\n      ", styles: ["@import\"~prismjs/themes/prism.css\";.code-container{display:flex;gap:20px}.code-block{flex:1;position:relative;overflow:auto;max-height:400px;padding:10px;background-color:#f5f5f5;border:1px solid #ddd;border-radius:5px}.code-block button{position:absolute;top:10px;right:1px;background-color:#4caf50;color:#fff;border:none;padding:5px 10px;border-radius:3px;cursor:pointer;font-size:.9em}.code-block input{top:10px;background-color:#4caf50;color:#fff;border:none;padding:5px 10px;border-radius:3px;cursor:pointer;font-size:.9em}.code-block button:hover{background-color:#45a049}.highlight-insert{background-color:#d4f1d4}.highlight-delete{background-color:#f8d7da}\n"] }]
        }], ctorParameters: function () { return []; } });

class HardcodesRemoverModule {
}
HardcodesRemoverModule.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule });
HardcodesRemoverModule.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverModule, declarations: [HardcodesRemoverComponent,
        DoitComponent], imports: [CommonModule], exports: [HardcodesRemoverComponent,
        DoitComponent] });
HardcodesRemoverModule.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverModule, imports: [CommonModule] });
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "14.3.0", ngImport: i0, type: HardcodesRemoverModule, decorators: [{
            type: NgModule,
            args: [{
                    declarations: [
                        HardcodesRemoverComponent,
                        DoitComponent
                    ],
                    imports: [
                        CommonModule
                    ],
                    exports: [
                        HardcodesRemoverComponent,
                        DoitComponent
                    ]
                }]
        }] });

/*
 * Public API Surface of hardcodes-remover
 */

/**
 * Generated bundle index. Do not edit.
 */

export { DoitComponent, HardcodesRemoverComponent, HardcodesRemoverModule, HardcodesRemoverService };
//# sourceMappingURL=ideepkaushik-hardcodes-remover.mjs.map
