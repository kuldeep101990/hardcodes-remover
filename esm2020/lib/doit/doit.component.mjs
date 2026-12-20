import { Component } from '@angular/core';
import * as Prism from 'prismjs';
import 'prismjs/components/prism-typescript.min.js'; // For TypeScript support
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
export class DoitComponent {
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZG9pdC5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9oYXJkY29kZXMtcmVtb3Zlci9zcmMvbGliL2RvaXQvZG9pdC5jb21wb25lbnQudHMiLCIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9oYXJkY29kZXMtcmVtb3Zlci9zcmMvbGliL2RvaXQvZG9pdC5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsU0FBUyxFQUFtRSxNQUFNLGVBQWUsQ0FBQztBQUMzRyxPQUFPLEtBQUssS0FBSyxNQUFNLFNBQVMsQ0FBQztBQUNqQyxPQUFPLDRDQUE0QyxDQUFDLENBQUUseUJBQXlCOzs7QUFPL0UsTUFBTSxPQUFPLGFBQWE7SUFReEI7UUFQQSxpQkFBWSxHQUFHLElBQUksR0FBRyxFQUFrQixDQUFDO1FBQ3pDLG1CQUFjLEdBQUcsVUFBVSxDQUFDO1FBSTVCLGVBQVUsR0FBWSxLQUFLLENBQUM7SUFJNUIsQ0FBQztJQUVELGtCQUFrQjtRQUNoQixLQUFLLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDdkIsQ0FBQztJQUVELFFBQVEsS0FBVSxDQUFDO0lBRW5CLDJDQUEyQztJQUMzQyxjQUFjLENBQUMsS0FBVTtRQUN2QixNQUFNLElBQUksR0FBRyxLQUFLLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUVuQyxJQUFJLElBQUksRUFBRTtZQUNSLE1BQU0sTUFBTSxHQUFHLElBQUksVUFBVSxFQUFFLENBQUM7WUFDaEMsTUFBTSxDQUFDLE1BQU0sR0FBRyxHQUFHLEVBQUU7Z0JBQ25CLElBQUksQ0FBQyxXQUFXLEdBQUcsTUFBTSxDQUFDLE1BQWdCLENBQUM7Z0JBQzNDLElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDO1lBQ3pCLENBQUMsQ0FBQztZQUNGLE1BQU0sQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUM7U0FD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LEdBQUcsRUFBRSxFQUFFLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQyx1QkFBdUIsRUFBRSxHQUFHLENBQUMsQ0FDckQsQ0FBQztJQUNKLENBQUM7OzBHQWxHVSxhQUFhOzhGQUFiLGFBQWEsZ0RDVDFCLDJxQkFlTTsyRkROTyxhQUFhO2tCQUx6QixTQUFTOytCQUNFLFVBQVUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21wb25lbnQsIE9uSW5pdCwgQWZ0ZXJWaWV3Q2hlY2tlZCwgQWZ0ZXJWaWV3SW5pdCwgRWxlbWVudFJlZiwgVmlld0NoaWxkICB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0ICogYXMgUHJpc20gZnJvbSAncHJpc21qcyc7XG5pbXBvcnQgJ3ByaXNtanMvY29tcG9uZW50cy9wcmlzbS10eXBlc2NyaXB0Lm1pbi5qcyc7ICAvLyBGb3IgVHlwZVNjcmlwdCBzdXBwb3J0XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1kb2l0JyxcbiAgdGVtcGxhdGVVcmw6ICcuL2RvaXQuY29tcG9uZW50Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9kb2l0LmNvbXBvbmVudC5jc3MnXVxufSlcbmV4cG9ydCBjbGFzcyBEb2l0Q29tcG9uZW50IGltcGxlbWVudHMgT25Jbml0LCBBZnRlclZpZXdDaGVja2VkIHtcbiAgdmFyaWFibGVzTWFwID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbiAgdmFyaWFibGVQcmVmaXggPSAncmVhZG9ubHknO1xuICBmaWxlQ29udGVudDphbnk7XG5vdXRwdXRUZXh0OiBhbnk7XG5cbiAgYmxvY2tzU2hvdzogYm9vbGVhbiA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgXG4gIH1cblxuICBuZ0FmdGVyVmlld0NoZWNrZWQoKSB7XG4gICAgUHJpc20uaGlnaGxpZ2h0QWxsKCk7XG4gIH1cblxuICBuZ09uSW5pdCgpOiB2b2lkIHt9XG5cbiAgLy8gSGFuZGxlcyB0aGUgZmlsZSBzZWxlY3Rpb24gZnJvbSB0aGUgdXNlclxuICBvbkZpbGVTZWxlY3RlZChldmVudDogYW55KTogdm9pZCB7XG4gICAgY29uc3QgZmlsZSA9IGV2ZW50LnRhcmdldC5maWxlc1swXTtcblxuICAgIGlmIChmaWxlKSB7XG4gICAgICBjb25zdCByZWFkZXIgPSBuZXcgRmlsZVJlYWRlcigpO1xuICAgICAgcmVhZGVyLm9ubG9hZCA9ICgpID0+IHtcbiAgICAgICAgdGhpcy5maWxlQ29udGVudCA9IHJlYWRlci5yZXN1bHQgYXMgc3RyaW5nO1xuICAgICAgICB0aGlzLmJsb2Nrc1Nob3cgPSB0cnVlO1xuICAgICAgfTtcbiAgICAgIHJlYWRlci5yZWFkQXNUZXh0KGZpbGUpO1xuICAgIH1cbiAgfVxuXG4gIC8vIE1ldGhvZCB0byBwcm9jZXNzIHRoZSBzZWxlY3RlZCBmaWxlXG4gIHByb2Nlc3NGaWxlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmZpbGVDb250ZW50KSB7XG4gICAgICBjb25zdCB1cGRhdGVkQ29udGVudCA9IHRoaXMuY29udmVydEhhcmRjb2RlZFRleHQodGhpcy5maWxlQ29udGVudCk7XG4gICAgICBjb25zb2xlLmxvZyh1cGRhdGVkQ29udGVudCk7XG4gICAgICB0aGlzLm91dHB1dFRleHQgPSB1cGRhdGVkQ29udGVudDtcbiAgICB9XG4gIH1cblxuICAvLyBNZXRob2QgdG8gY29udmVydCBoYXJkY29kZWQgdGV4dCBpbnRvIHZhcmlhYmxlIG5hbWVzXG4gIGNvbnZlcnRIYXJkY29kZWRUZXh0KGZpbGVDb250ZW50OiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIGNvbnN0IHJlZ2V4ID0gLyhbJ1wiXSkoLio/KVxcMS9nO1xuICAgIGxldCBtYXRjaDtcbiAgICBsZXQgZmlsZUNvbnRlbnRUb1Byb2Nlc3MgPSBmaWxlQ29udGVudC5zcGxpdCgnT25Jbml0IHsnKVsxXTtcbiAgICBsZXQgdXBkYXRlZENvbnRlbnQgPSBmaWxlQ29udGVudFRvUHJvY2VzcztcblxuICAgIHdoaWxlICgobWF0Y2ggPSByZWdleC5leGVjKGZpbGVDb250ZW50VG9Qcm9jZXNzKSkgIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IGhhcmRjb2RlZFRleHQgPSBtYXRjaFsyXS50cmltKCk7IC8vIFRyaW0gbGVhZGluZy90cmFpbGluZyBzcGFjZXNcblxuICAgICAgIGlmICghaGFyZGNvZGVkVGV4dCB8fCAvXlteYS16QS1aMC05XSskLy50ZXN0KGhhcmRjb2RlZFRleHQpKXtcbiAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgIH1cblxuICAgICAgY29uc3QgdmFyaWFibGVOYW1lID0gdGhpcy5jcmVhdGVWYXJpYWJsZU5hbWUobWF0Y2hbMl0pO1xuXG4gICAgICAvLyBBZGQgdGhlIHZhcmlhYmxlIGlmIG5vdCBhbHJlYWR5IHByZXNlbnRcbiAgICAgIGlmICghdGhpcy52YXJpYWJsZXNNYXAuaGFzKHZhcmlhYmxlTmFtZSkpIHtcbiAgICAgICAgdGhpcy52YXJpYWJsZXNNYXAuc2V0KHZhcmlhYmxlTmFtZSwgbWF0Y2hbMl0pO1xuICAgICAgfVxuXG4gICAgICAvLyBFc2NhcGUgc3BlY2lhbCBjaGFyYWN0ZXJzIGZvciByZXBsYWNlbWVudFxuICAgICAgY29uc3QgZXNjYXBlZFRleHQgPSBtYXRjaFsyXS5yZXBsYWNlKC9bLS9cXFxcXiQqKz8uKCl8W1xcXXt9XS9nLCAnXFxcXCQmJyk7XG4gICAgICB1cGRhdGVkQ29udGVudCA9IHVwZGF0ZWRDb250ZW50LnJlcGxhY2UoXG4gICAgICAgIG5ldyBSZWdFeHAoYChbJ1wiXSkke2VzY2FwZWRUZXh0fVxcXFwxYCwgJ2cnKSxcbiAgICAgICAgYHRoaXMuJHt2YXJpYWJsZU5hbWV9YFxuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBHZW5lcmF0ZSB2YXJpYWJsZSBkZWNsYXJhdGlvbnNcbiAgICBsZXQgdmFyaWFibGVEZWNsYXJhdGlvbnMgPSAnJztcbiAgICB0aGlzLnZhcmlhYmxlc01hcC5mb3JFYWNoKCh2YWx1ZSwga2V5KSA9PiB7XG4gICAgICB2YXJpYWJsZURlY2xhcmF0aW9ucyArPSBgJHt0aGlzLnZhcmlhYmxlUHJlZml4fSAke2tleX06ICcke3ZhbHVlfSc7XFxuYDtcbiAgICB9KTtcblxuICAgIHVwZGF0ZWRDb250ZW50ID0gYCR7ZmlsZUNvbnRlbnQuc3BsaXQoJ09uSW5pdCB7JylbMF19IE9uSW5pdCB7IFxcbiAke3ZhcmlhYmxlRGVjbGFyYXRpb25zfVxcbiR7dXBkYXRlZENvbnRlbnR9YDtcblxuICAgIHJldHVybiB1cGRhdGVkQ29udGVudDtcbiAgfVxuXG4gIC8vIENyZWF0ZSBhIHZhbGlkIHZhcmlhYmxlIG5hbWUgZnJvbSBoYXJkY29kZWQgdGV4dFxuICBwcml2YXRlIGNyZWF0ZVZhcmlhYmxlTmFtZShoYXJkY29kZWRUZXh0OiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHJldHVybiAoXG4gICAgICBoYXJkY29kZWRUZXh0XG4gICAgICAgIC5yZXBsYWNlKC9bXmEtekEtWjAtOV0vZywgJ18nKSAvLyBSZXBsYWNlIGFueSBub24tYWxwaGFudW1lcmljIGNoYXJhY3RlciB3aXRoICdfJ1xuICAgICAgICAucmVwbGFjZSgvX3syLH0vZywgJ18nKSAvLyBSZXBsYWNlIG11bHRpcGxlIHVuZGVyc2NvcmVzIHdpdGggYSBzaW5nbGUgJ18nXG4gICAgICAgIC5yZXBsYWNlKC9eX3xfJC9nLCAnJykgKyAvLyBSZW1vdmUgbGVhZGluZy90cmFpbGluZyB1bmRlcnNjb3Jlc1xuICAgICAgJ1ZhcidcbiAgICApO1xuICB9XG5cbiAgIC8vIE1ldGhvZCB0byBjb3B5IHRleHQgdG8gY2xpcGJvYXJkXG4gICBjb3B5VG9DbGlwYm9hcmQodGV4dDogc3RyaW5nKSB7XG4gICAgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQodGV4dCkudGhlbihcbiAgICAgICgpID0+IGFsZXJ0KCdDb3BpZWQgdG8gY2xpcGJvYXJkIScpLFxuICAgICAgKGVycikgPT4gY29uc29sZS5lcnJvcignQ291bGQgbm90IGNvcHkgdGV4dDogJywgZXJyKVxuICAgICk7XG4gIH1cbn1cbiIsIjxkaXYgY2xhc3M9XCJjb2RlLWJsb2NrXCI+XG4gICAgPGlucHV0IHR5cGU9XCJmaWxlXCIgKGNoYW5nZSk9XCJvbkZpbGVTZWxlY3RlZCgkZXZlbnQpXCIgLz5cbiAgICA8YnV0dG9uIChjbGljayk9XCJwcm9jZXNzRmlsZSgpXCI+UmVwbGFjZSBoYXJkY29kZXMgd2l0aCB2YXJpYWJsZXM8L2J1dHRvbj5cbiAgICA8L2Rpdj5cbiAgICBcbiAgICA8ZGl2IGNsYXNzPVwiY29kZS1jb250YWluZXJcIiAqbmdJZj1cImJsb2Nrc1Nob3dcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvZGUtYmxvY2tcIj5cbiAgICAgICAgICA8YnV0dG9uIChjbGljayk9XCJjb3B5VG9DbGlwYm9hcmQoZmlsZUNvbnRlbnQpXCI+Q29weTwvYnV0dG9uPlxuICAgICAgICAgIDxwcmU+PGNvZGUgY2xhc3M9XCJsYW5ndWFnZS10eXBlc2NyaXB0XCI+e3tmaWxlQ29udGVudH19PC9jb2RlPjwvcHJlPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvZGUtYmxvY2tcIj5cbiAgICAgICAgICA8YnV0dG9uIChjbGljayk9XCJjb3B5VG9DbGlwYm9hcmQob3V0cHV0VGV4dClcIj5Db3B5PC9idXR0b24+XG4gICAgICAgICAgPHByZT48Y29kZSBjbGFzcz1cImxhbmd1YWdlLXR5cGVzY3JpcHRcIj57e291dHB1dFRleHR9fTwvY29kZT48L3ByZT5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgICJdfQ==