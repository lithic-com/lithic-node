// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { CursorPage, type CursorPageParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class LineItems extends APIResource {
  /**
   * List the line items for a given statement within a given financial account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const lineItem of client.financialAccounts.statements.lineItems.list(
   *   'statement_token',
   *   {
   *     financial_account_token:
   *       '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    statementToken: string,
    params: LineItemListParams,
    options?: RequestOptions,
  ): PagePromise<StatementLineItemsDataCursorPage, StatementLineItems.Data> {
    const { financial_account_token, ...query } = params;
    return this._client.getAPIList(
      path`/v1/financial_accounts/${financial_account_token}/statements/${statementToken}/line_items`,
      CursorPage<StatementLineItems.Data>,
      { query, ...options },
    );
  }
}

export type StatementLineItemsDataCursorPage = CursorPage<StatementLineItems.Data>;

export interface LineItemListResponse extends StatementLineItems.Data {}

export interface StatementLineItems {
  data: Array<StatementLineItems.Data>;

  has_more: boolean;
}

export namespace StatementLineItems {
  export interface Data {
    /**
     * Globally unique identifier for a Statement Line Item
     */
    token: string;

    /**
     * Transaction amount in cents
     */
    amount: number;

    /**
     * Note: Inbound wire transfers are coming soon (availability varies by partner
     * bank). The WIRE category is a preview. To learn more, contact your customer
     * success manager.
     */
    category:
      | 'ACH'
      | 'WIRE'
      | 'STABLECOIN'
      | 'INTRA_BANK'
      | 'BALANCE_OR_FUNDING'
      | 'FEE'
      | 'REWARD'
      | 'ADJUSTMENT'
      | 'DERECOGNITION'
      | 'DISPUTE'
      | 'CARD'
      | 'EXTERNAL_ACH'
      | 'EXTERNAL_CHECK'
      | 'EXTERNAL_FEDNOW'
      | 'EXTERNAL_RTP'
      | 'EXTERNAL_STABLECOIN'
      | 'EXTERNAL_TRANSFER'
      | 'EXTERNAL_WIRE'
      | 'MANAGEMENT_ADJUSTMENT'
      | 'MANAGEMENT_DISPUTE'
      | 'MANAGEMENT_FEE'
      | 'MANAGEMENT_REWARD'
      | 'MANAGEMENT_DISBURSEMENT'
      | 'HOLD'
      | 'PROGRAM_FUNDING'
      | 'PROGRAM_TRANSFER';

    /**
     * Timestamp of when the line item was generated
     */
    created: string;

    /**
     * 3-character alphabetic ISO 4217 code for the settling currency of the
     * transaction
     */
    currency: string;

    /**
     * Date that the transaction effected the account balance
     */
    effective_date: string;

    event_type:
      | 'ACH_ORIGINATION_CANCELLED'
      | 'ACH_ORIGINATION_INITIATED'
      | 'ACH_ORIGINATION_PROCESSED'
      | 'ACH_ORIGINATION_RELEASED'
      | 'ACH_ORIGINATION_REJECTED'
      | 'ACH_ORIGINATION_REVIEWED'
      | 'ACH_ORIGINATION_SETTLED'
      | 'ACH_ORIGINATION_SUBMITTED'
      | 'ACH_RECEIPT_PROCESSED'
      | 'ACH_RECEIPT_RELEASED'
      | 'ACH_RECEIPT_SETTLED'
      | 'ACH_RETURN_INITIATED'
      | 'ACH_RETURN_PROCESSED'
      | 'ACH_RETURN_REJECTED'
      | 'ACH_RETURN_SETTLED'
      | 'AUTHORIZATION'
      | 'AUTHORIZATION_ADVICE'
      | 'AUTHORIZATION_EXPIRY'
      | 'AUTHORIZATION_REVERSAL'
      | 'BALANCE_INQUIRY'
      | 'BILLING_ERROR'
      | 'BILLING_ERROR_REVERSAL'
      | 'CARD_TO_CARD'
      | 'CASH_BACK'
      | 'CASH_BACK_REVERSAL'
      | 'CLEARING'
      | 'COLLECTION'
      | 'CORRECTION_CREDIT'
      | 'CORRECTION_DEBIT'
      | 'CREDIT_AUTHORIZATION'
      | 'CREDIT_AUTHORIZATION_ADVICE'
      | 'CURRENCY_CONVERSION'
      | 'CURRENCY_CONVERSION_REVERSAL'
      | 'DISPUTE_WON'
      | 'EXTERNAL_ACH_CANCELED'
      | 'EXTERNAL_ACH_INITIATED'
      | 'EXTERNAL_ACH_RELEASED'
      | 'EXTERNAL_ACH_REVERSED'
      | 'EXTERNAL_ACH_SETTLED'
      | 'EXTERNAL_CHECK_CANCELED'
      | 'EXTERNAL_CHECK_INITIATED'
      | 'EXTERNAL_CHECK_RELEASED'
      | 'EXTERNAL_CHECK_REVERSED'
      | 'EXTERNAL_CHECK_SETTLED'
      | 'EXTERNAL_FEDNOW_CANCELED'
      | 'EXTERNAL_FEDNOW_INITIATED'
      | 'EXTERNAL_FEDNOW_RELEASED'
      | 'EXTERNAL_FEDNOW_REVERSED'
      | 'EXTERNAL_FEDNOW_SETTLED'
      | 'EXTERNAL_INTEREST_EARNED'
      | 'EXTERNAL_INTEREST_EARNED_REVERSAL'
      | 'EXTERNAL_RTP_CANCELED'
      | 'EXTERNAL_RTP_INITIATED'
      | 'EXTERNAL_RTP_RELEASED'
      | 'EXTERNAL_RTP_REVERSED'
      | 'EXTERNAL_RTP_SETTLED'
      | 'EXTERNAL_STABLECOIN_CANCELED'
      | 'EXTERNAL_STABLECOIN_INITIATED'
      | 'EXTERNAL_STABLECOIN_RELEASED'
      | 'EXTERNAL_STABLECOIN_REVERSED'
      | 'EXTERNAL_STABLECOIN_SETTLED'
      | 'EXTERNAL_TRANSFER_CANCELED'
      | 'EXTERNAL_TRANSFER_INITIATED'
      | 'EXTERNAL_TRANSFER_RELEASED'
      | 'EXTERNAL_TRANSFER_REVERSED'
      | 'EXTERNAL_TRANSFER_SETTLED'
      | 'EXTERNAL_WIRE_CANCELED'
      | 'EXTERNAL_WIRE_INITIATED'
      | 'EXTERNAL_WIRE_RELEASED'
      | 'EXTERNAL_WIRE_REVERSED'
      | 'EXTERNAL_WIRE_SETTLED'
      | 'FEE'
      | 'FEE_REVERSAL'
      | 'FINANCIAL_AUTHORIZATION'
      | 'FINANCIAL_CREDIT_AUTHORIZATION'
      | 'INSTALLMENT_FEE'
      | 'INSTALLMENT_FEE_REVERSAL'
      | 'INTEREST'
      | 'INTEREST_REVERSAL'
      | 'INTERNAL_ADJUSTMENT'
      | 'INTRA_BANK_CANCELED'
      | 'INTRA_BANK_INITIATED'
      | 'INTRA_BANK_SETTLED'
      | 'LATE_PAYMENT'
      | 'LATE_PAYMENT_REVERSAL'
      | 'LOSS_WRITE_OFF'
      | 'PROVISIONAL_CREDIT'
      | 'PROVISIONAL_CREDIT_REVERSAL'
      | 'SERVICE'
      | 'RETURN'
      | 'RETURN_REVERSAL'
      | 'TRANSFER'
      | 'TRANSFER_INSUFFICIENT_FUNDS'
      | 'RETURNED_PAYMENT'
      | 'RETURNED_PAYMENT_REVERSAL'
      | 'LITHIC_NETWORK_PAYMENT'
      | 'LITHIC_PROGRAM_TRANSFER'
      | 'BANK_PROGRAM_TRANSFER'
      | 'ANNUAL'
      | 'ANNUAL_REVERSAL'
      | 'QUARTERLY'
      | 'QUARTERLY_REVERSAL'
      | 'MONTHLY'
      | 'MONTHLY_REVERSAL'
      | 'ACCOUNT_TO_ACCOUNT'
      | 'STABLECOIN_RECEIVED'
      | 'STABLECOIN_INITIATED'
      | 'STABLECOIN_REVIEWED'
      | 'STABLECOIN_SENT'
      | 'STABLECOIN_SETTLED'
      | 'STABLECOIN_REJECTED'
      | 'INSTANCE_TO_INSTANCE';

    /**
     * Globally unique identifier for a financial account
     */
    financial_account_token: string;

    /**
     * Globally unique identifier for a financial transaction event
     */
    financial_transaction_event_token: string;

    /**
     * Globally unique identifier for a financial transaction
     */
    financial_transaction_token: string;

    /**
     * Globally unique identifier for a card
     */
    card_token?: string | null;

    descriptor?: string;

    /**
     * Subtype of the event that generated the line items
     */
    event_subtype?: string | null;

    /**
     * Date of the loan tape that generated this line item
     */
    loan_tape_date?: string | null;
  }
}

export interface LineItemListParams extends CursorPageParams {
  /**
   * Path param: Globally unique identifier for financial account.
   */
  financial_account_token: string;
}

// back compatibility
class StatementLineItemsDataCursorPageOld extends CursorPage<StatementLineItems.Data> {}

export const LineItemListResponsesCursorPage = StatementLineItemsDataCursorPageOld;

// Here for back compatibility
LineItems.LineItemListResponsesCursorPage = LineItemListResponsesCursorPage;

export declare namespace LineItems {
  export {
    type StatementLineItems as StatementLineItems,
    type StatementLineItemsDataCursorPage as StatementLineItemsDataCursorPage,
    type LineItemListParams as LineItemListParams,

    // Here for back compatibility
    type LineItemListResponse as LineItemListResponse,
    LineItemListResponsesCursorPage as LineItemListResponsesCursorPage,
  };
}
