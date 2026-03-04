import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DocItem {
    id: number;
    shortTitle: string;
    khmer: string;
}

@Component({
    selector: 'app-document-form',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="document-container">
        <div *ngFor="let item of documentItems; let idx = index" class="doc-card mb-3"
            [class.active]="activeIndex() === idx"
            [class.completed]="uploadedFiles()[item.id]"
            [class.disabled]="idx > nextAvailableIndex()">
            
            <!-- Card Header -->
            <div class="doc-header d-flex align-items-center p-3 cursor-pointer" (click)="onHeaderClick(idx)">
                <div class="doc-number me-3 d-flex align-items-center justify-content-center" 
                     [class.done]="uploadedFiles()[item.id]">
                    <i *ngIf="uploadedFiles()[item.id]" class="bi bi-check-lg"></i>
                    <span *ngIf="!uploadedFiles()[item.id]">{{ idx + 1 }}</span>
                </div>
                <div class="doc-title flex-grow-1 fw-medium text-muted" [class.text-primary]="activeIndex() === idx">
                    {{ item.shortTitle }}
                </div>
                <i class="bi" [class.bi-chevron-up]="activeIndex() === idx" [class.bi-chevron-down]="activeIndex() !== idx"></i>
            </div>

            <!-- Expandable Body -->
            <div *ngIf="activeIndex() === idx" class="doc-body px-3 pb-3">
                <p class="doc-desc small text-muted mb-3">{{ item.khmer }}</p>

                <!-- Uploaded file -->
                <div *ngIf="uploadedFiles()[item.id] as file" class="uploaded-file d-flex align-items-center justify-content-between p-2 border border-success rounded bg-light">
                    <div class="file-info d-flex align-items-center overflow-hidden">
                        <i class="bi bi-file-earmark-check text-success me-2 fs-5"></i>
                        <div class="text-truncate">
                            <div class="small fw-medium text-truncate">{{ file.name }}</div>
                            <div class="x-small text-muted">{{ formatSize(file.size) }}</div>
                        </div>
                    </div>
                    <button type="button" class="btn btn-link text-danger p-1" (click)="removeFile(item.id)" title="លុប">
                        <i class="bi bi-x-lg"></i>
                    </button>
                </div>

                <!-- Drop zone -->
                <label *ngIf="!uploadedFiles()[item.id]" 
                    class="drop-zone d-flex flex-column align-items-center justify-content-center p-4 border border-2 border-dashed rounded cursor-pointer"
                    [class.drag-active]="dragTarget() === item.id"
                    (dragover)="$event.preventDefault(); dragTarget.set(item.id)"
                    (dragleave)="dragTarget.set(null)"
                    (drop)="onDrop($event, item.id, idx)">
                    
                    <i class="bi bi-cloud-arrow-up fs-2 text-primary mb-2"></i>
                    <span class="small">ទម្លាក់ឯកសារ ឬ <strong>ចុចជ្រើសរើស</strong></span>
                    <input type="file" class="d-none" (change)="onFileSelect($event, item.id, idx)"
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx">
                </label>
            </div>
        </div>

        <!-- All done message -->
        <div *ngIf="allUploaded()" class="all-done p-3 mt-3 text-center border border-success rounded bg-success-subtle text-success fw-bold">
            <i class="bi bi-check-circle-fill me-2"></i>
            ឯកសារទាំងអស់ត្រូវបានភ្ជាប់រួចរាល់
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
    .doc-card { border: 1px solid var(--border-color); border-radius: 10px; transition: all 0.2s; }
    .doc-card.active { border-color: var(--primary); box-shadow: 0 4px 12px rgba(0, 61, 124, 0.08); }
    .doc-card.completed { border-color: var(--clr-success, #28a745); }
    .doc-card.disabled { opacity: 0.5; pointer-events: none; }
    .doc-number { width: 30px; height: 30px; border-radius: 50%; background: #eee; font-size: 0.85rem; font-weight: 600; }
    .doc-number.done { background: var(--clr-success, #28a745); color: white; }
    .cursor-pointer { cursor: pointer; }
    .x-small { font-size: 0.7rem; }
  `]
})
export class DocumentFormComponent {
    activeIndex = signal<number>(0);
    uploadedFiles = signal<Record<number, any>>({});
    dragTarget = signal<number | null>(null);

    documentItems: DocItem[] = [
        { id: 1, shortTitle: "អត្តសញ្ញាណបណ្ណ ឬ លិខិតឆ្លងដែន", khmer: "សេចក្តីចម្លងអត្តសញ្ញាណបណ្ណ (សញ្ជាតិខ្មែរ) ឬ លិខិតឆ្លងដែន (សញ្ជាតិបរទេស) ដែលមានការបញ្ជាក់នីត្យានុកូលកម្ម" },
        { id: 2, shortTitle: "វិញ្ញាបនបត្រចុះបញ្ជីពាណិជ្ជកម្ម", khmer: "សេចក្តីចម្លងវិញ្ញាបនបត្រចុះបញ្ជីពាណិជ្ជកម្ម ដែលមានការបញ្ជាក់នីត្យានុកូលកម្ម" },
        { id: 3, shortTitle: "បណ្ណប៉ាតង់", khmer: "សេចក្តីចម្លងបណ្ណប៉ាតង់ ដែលមានការបញ្ជាក់នីត្យានុកូលកម្ម" },
        { id: 4, shortTitle: "លក្ខន្តិកៈក្រុមហ៊ុន", khmer: "សេចក្តីចម្លងលក្ខន្តិកៈក្រុមហ៊ុន ដែលមានការបញ្ជាក់នីត្យានុកូលកម្ម" },
        { id: 5, shortTitle: "កិច្ចសន្យាជាមួយដៃគូក្រៅប្រទេស", khmer: "កិច្ចសន្យាជាមួយដៃគូក្រៅប្រទេស ដែលមានការបញ្ជាក់នីត្យានុកូលកម្ម" },
        { id: 6, shortTitle: "វិញ្ញាបនបត្រកម្មសិទ្ធិ ឬ កិច្ចសន្យាជួល", khmer: "សេចក្តីចម្លងវិញ្ញាបនបត្រសម្គាល់ម្ចាស់អចលនវត្ថុ ឬកិច្ចសន្យាជួលទីតាំង ដែលមានការបញ្ជាក់នីត្យានុកូលកម្ម" },
        { id: 7, shortTitle: "វិញ្ញាបនបត្រភ្នាក់ងារនាំចូល (ចាស់)", khmer: "វិញ្ញាបនបត្រទទួលស្គាល់គុណវុឌ្ឍិជាភ្នាក់ងារនាំចូល ផ្គង់ផ្គង់ និងចែកចាយគ្រឿងសម្ភារបរិក្ខារ (ចាស់)" },
    ];

    nextAvailableIndex = computed(() => {
        const files = this.uploadedFiles();
        for (let i = 0; i < this.documentItems.length; i++) {
            if (!files[this.documentItems[i].id]) return i;
        }
        return this.documentItems.length;
    });

    allUploaded = computed(() =>
        this.documentItems.every(item => this.uploadedFiles()[item.id])
    );

    onHeaderClick(idx: number) {
        if (idx <= this.nextAvailableIndex()) {
            this.activeIndex.set(this.activeIndex() === idx ? -1 : idx);
        }
    }

    onFileSelect(event: any, id: number, idx: number) {
        const file = event.target.files[0];
        if (file) {
            this.addFile(id, file, idx);
        }
    }

    onDrop(event: DragEvent, id: number, idx: number) {
        event.preventDefault();
        this.dragTarget.set(null);
        const file = event.dataTransfer?.files[0];
        if (file) {
            this.addFile(id, file, idx);
        }
    }

    private addFile(id: number, file: any, idx: number) {
        const currentFiles = this.uploadedFiles();
        currentFiles[id] = file;
        this.uploadedFiles.set({ ...currentFiles });
        this.autoAdvance(idx);
    }

    private autoAdvance(currentIdx: number) {
        if (currentIdx + 1 < this.documentItems.length && !this.uploadedFiles()[this.documentItems[currentIdx + 1].id]) {
            setTimeout(() => { this.activeIndex.set(currentIdx + 1); }, 300);
        }
    }

    removeFile(id: number) {
        const currentFiles = this.uploadedFiles();
        delete currentFiles[id];
        this.uploadedFiles.set({ ...currentFiles });
    }

    formatSize(bytes: number): string {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }
}
