import { Injectable, signal } from '@angular/core';

export interface ExchangeRate {
    id: number;
    currency: string;
    rate_per_usd: string;
    active: number;
    created_at: string;
    updated_at: string;
}

export interface InvoiceStatement {
    id: number;
    application_form_id: number;
    service_no: string | null;
    application_receipt_no: string | null;
    application_receipt_date: string | null;
    invoice_no: string;
    invoice_date: string | null;
    receipt_payment_no: string | null;
    receipt_payment_date: string | null;
    amount_khr: string | null;
    amount_usd: string;
    exchange_rate_id: number;
    bank_name: string;
    created_at: string;
    updated_at: string;
    application_id: string;
    company_name_km: string;
    company_name_en: string;
    rate_per_usd: string;
}

@Injectable({
    providedIn: 'root'
})
export class FinanceService {
    private exchangeRatesData = [
        { "id": 1, "currency": "KHR", "rate_per_usd": "4100.00", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 2, "currency": "KHR", "rate_per_usd": "4043.74", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 3, "currency": "KHR", "rate_per_usd": "4054.46", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 4, "currency": "KHR", "rate_per_usd": "4041.76", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 5, "currency": "KHR", "rate_per_usd": "4128.67", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 6, "currency": "KHR", "rate_per_usd": "4194.44", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 7, "currency": "KHR", "rate_per_usd": "4058.66", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 8, "currency": "KHR", "rate_per_usd": "4063.07", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 9, "currency": "KHR", "rate_per_usd": "4077.74", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" },
        { "id": 10, "currency": "KHR", "rate_per_usd": "4170.16", "active": 1, "created_at": "2026-03-08T21:10:31.000Z", "updated_at": "2026-03-08T21:10:31.000Z" }
    ];

    private invoiceStatementsData = [
        {
            "id": 1,
            "application_form_id": 1,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0001",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "197.03",
            "exchange_rate_id": 1,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0001",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 19",
            "company_name_en": "Sample Company 19",
            "rate_per_usd": "4100.00"
        },
        {
            "id": 2,
            "application_form_id": 2,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0002",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "418.52",
            "exchange_rate_id": 7,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0002",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 15",
            "company_name_en": "Sample Company 15",
            "rate_per_usd": "4058.66"
        },
        {
            "id": 3,
            "application_form_id": 3,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0003",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "281.63",
            "exchange_rate_id": 11,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0003",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 27",
            "company_name_en": "Sample Company 27",
            "rate_per_usd": "4118.09"
        },
        {
            "id": 4,
            "application_form_id": 4,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0004",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "718.32",
            "exchange_rate_id": 20,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0004",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 4",
            "company_name_en": "Sample Company 4",
            "rate_per_usd": "4015.77"
        },
        {
            "id": 5,
            "application_form_id": 5,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0005",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "888.97",
            "exchange_rate_id": 6,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0005",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 1",
            "company_name_en": "Sample Company 1",
            "rate_per_usd": "4194.44"
        },
        {
            "id": 6,
            "application_form_id": 6,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0006",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "248.61",
            "exchange_rate_id": 3,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0006",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 30",
            "company_name_en": "Sample Company 30",
            "rate_per_usd": "4054.46"
        },
        {
            "id": 7,
            "application_form_id": 7,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0007",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "110.04",
            "exchange_rate_id": 23,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0007",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 16",
            "company_name_en": "Sample Company 16",
            "rate_per_usd": "4182.90"
        },
        {
            "id": 8,
            "application_form_id": 8,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0008",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "564.59",
            "exchange_rate_id": 18,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0008",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 14",
            "company_name_en": "Sample Company 14",
            "rate_per_usd": "4166.75"
        },
        {
            "id": 9,
            "application_form_id": 9,
            "service_no": null,
            "application_receipt_no": null,
            "application_receipt_date": null,
            "invoice_no": "INV-2026-0009",
            "invoice_date": null,
            "receipt_payment_no": null,
            "receipt_payment_date": null,
            "amount_khr": null,
            "amount_usd": "966.93",
            "exchange_rate_id": 4,
            "bank_name": "ABA Bank",
            "created_at": "2026-03-08T21:10:32.000Z",
            "updated_at": "2026-03-08T21:10:32.000Z",
            "application_id": "APP-2026-0009",
            "company_name_km": "ក្រុមហ៊ុនគំរូ 9",
            "company_name_en": "Sample Company 9",
            "rate_per_usd": "4041.76"
        }
    ];

    public exchangeRates = signal<ExchangeRate[]>(this.exchangeRatesData);
    public invoiceStatements = signal<InvoiceStatement[]>(this.invoiceStatementsData);

    getExchangeRates() {
        return this.exchangeRates;
    }

    getInvoiceStatements() {
        return this.invoiceStatements;
    }
}
