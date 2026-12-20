import { OnInit, AfterViewChecked } from '@angular/core';
import 'prismjs/components/prism-typescript.min.js';
import * as i0 from "@angular/core";
export declare class DoitComponent implements OnInit, AfterViewChecked {
    variablesMap: Map<string, string>;
    variablePrefix: string;
    fileContent: any;
    outputText: any;
    blocksShow: boolean;
    constructor();
    ngAfterViewChecked(): void;
    ngOnInit(): void;
    onFileSelected(event: any): void;
    processFile(): void;
    convertHardcodedText(fileContent: string): string;
    private createVariableName;
    copyToClipboard(text: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<DoitComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DoitComponent, "app-doit", never, {}, {}, never, never, false>;
}
