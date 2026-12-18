// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as AccountActivityAPI from './account-activity';
import * as BalancesAPI from './balances';
import { APIPromise } from '../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Payments extends APIResource {
  /**
   * Initiates an ACH payment between a financial account and an external bank
   * account.
   *
   * This endpoint originates on the ACH rail only. To send a stablecoin payout, use
   * the
   * [Create stablecoin payment](https://docs.lithic.com/reference/createstablecoinpayment)
   * endpoint. Payments on every rail are read back through
   * [List payments](https://docs.lithic.com/reference/searchpayments).
   *
   * @example
   * ```ts
   * const payment = await client.payments.create({
   *   amount: 1,
   *   external_bank_account_token:
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   financial_account_token:
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   method: 'ACH_NEXT_DAY',
   *   method_attributes: { sec_code: 'CCD' },
   *   type: 'COLLECTION',
   * });
   * ```
   */
  create(body: PaymentCreateParams, options?: RequestOptions): APIPromise<PaymentCreateResponse> {
    return this._client.post('/v1/payments', { body, ...options });
  }

  /**
   * Get the payment by token.
   *
   * @example
   * ```ts
   * const payment = await client.payments.retrieve(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  retrieve(paymentToken: string, options?: RequestOptions): APIPromise<Payment> {
    return this._client.get(path`/v1/payments/${paymentToken}`, options);
  }

  /**
   * List all the payments for the provided search criteria.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const payment of client.payments.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: PaymentListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PaymentsCursorPage, Payment> {
    return this._client.getAPIList('/v1/payments', CursorPage<Payment>, { query, ...options });
  }

  /**
   * Initiates a stablecoin payout from a financial account to a registered
   * blockchain recipient.
   *
   * The recipient must have been registered with
   * [Create blockchain recipient](https://docs.lithic.com/reference/createblockchainrecipient)
   * and have completed address screening — only a recipient in the `ENABLED`
   * verification state can receive a payout. The destination address and chain come
   * from the recipient, so they are not supplied here.
   *
   * Only payouts are initiated through this endpoint. Stablecoin pay-ins are
   * credited from on-chain deposits to a financial account's deposit address and are
   * not created through the API. Funds are placed on hold when the payout is
   * initiated, and a payout that fails on chain reverses that hold. A payout cannot
   * be cancelled once it has been submitted on chain.
   *
   * This endpoint is only available to stablecoin-enabled programs. Contact your
   * customer success manager to learn more.
   *
   * @example
   * ```ts
   * const response = await client.payments.createStablecoin({
   *   amount: 1588,
   *   blockchain_recipient_token:
   *     '1e3fdb71-4b52-4a30-a7a9-52c85e26a1d9',
   *   financial_account_token:
   *     '35b0c466-a3e3-519a-9549-ead6a6a2277d',
   *   type: 'PAYMENT',
   *   memo: 'Vendor payout',
   * });
   * ```
   */
  createStablecoin(
    body: PaymentCreateStablecoinParams,
    options?: RequestOptions,
  ): APIPromise<PaymentCreateStablecoinResponse> {
    return this._client.post('/v1/payments/stablecoin', { body, ...options });
  }

  /**
   * Retry an origination which has been returned.
   *
   * @example
   * ```ts
   * const response = await client.payments.retry(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { method: 'ACH_SAME_DAY' },
   * );
   * ```
   */
  retry(
    paymentToken: string,
    body: PaymentRetryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PaymentRetryResponse> {
    return this._client.post(path`/v1/payments/${paymentToken}/retry`, { body, ...options });
  }

  /**
   * Return an ACH payment with a specified return reason code. Returns must be
   * initiated within the time window specified by NACHA rules for each return code
   * (typically 2 banking days for most codes, 60 calendar days for unauthorized
   * debits). For a complete list of return codes and their meanings, see the
   * [ACH Return Reasons documentation](https://docs.lithic.com/docs/ach-overview#ach-return-reasons).
   *
   * Note:
   *
   * - This endpoint does not modify the state of the financial account associated
   *   with the payment. If you would like to change the account state, use the
   *   [Update financial account status](https://docs.lithic.com/reference/updatefinancialaccountstatus)
   *   endpoint.
   * - By default this endpoint is not enabled for your account. Please contact your
   *   implementations manager to enable this feature.
   *
   * @example
   * ```ts
   * const payment = await client.payments.return(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     financial_account_token:
   *       '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     return_reason_code: 'R01',
   *   },
   * );
   * ```
   */
  return(paymentToken: string, body: PaymentReturnParams, options?: RequestOptions): APIPromise<Payment> {
    return this._client.post(path`/v1/payments/${paymentToken}/return`, { body, ...options });
  }

  /**
   * Simulate payment lifecycle event
   *
   * @example
   * ```ts
   * const response = await client.payments.simulateAction(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { event_type: 'ACH_ORIGINATION_REVIEWED' },
   * );
   * ```
   */
  simulateAction(
    paymentToken: string,
    body: PaymentSimulateActionParams,
    options?: RequestOptions,
  ): APIPromise<PaymentSimulateActionResponse> {
    return this._client.post(path`/v1/simulate/payments/${paymentToken}/action`, { body, ...options });
  }

  /**
   * Simulates a receipt of a Payment.
   *
   * @example
   * ```ts
   * const response = await client.payments.simulateReceipt({
   *   token: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   amount: 0,
   *   financial_account_token:
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   receipt_type: 'RECEIPT_CREDIT',
   * });
   * ```
   */
  simulateReceipt(
    body: PaymentSimulateReceiptParams,
    options?: RequestOptions,
  ): APIPromise<PaymentSimulateReceiptResponse> {
    return this._client.post('/v1/simulate/payments/receipt', { body, ...options });
  }

  /**
   * Simulates a release of a Payment.
   *
   * @example
   * ```ts
   * const response = await client.payments.simulateRelease({
   *   payment_token: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * });
   * ```
   */
  simulateRelease(
    body: PaymentSimulateReleaseParams,
    options?: RequestOptions,
  ): APIPromise<PaymentSimulateReleaseResponse> {
    return this._client.post('/v1/simulate/payments/release', { body, ...options });
  }

  /**
   * Simulates a return of a Payment.
   *
   * @example
   * ```ts
   * const response = await client.payments.simulateReturn({
   *   payment_token: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * });
   * ```
   */
  simulateReturn(
    body: PaymentSimulateReturnParams,
    options?: RequestOptions,
  ): APIPromise<PaymentSimulateReturnResponse> {
    return this._client.post('/v1/simulate/payments/return', { body, ...options });
  }
}

export type PaymentsCursorPage = CursorPage<Payment>;

/**
 * Payment transaction
 */
export interface Payment {
  /**
   * Unique identifier for the transaction
   */
  token: string;

  /**
   * Transaction category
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
   * ISO 8601 timestamp of when the transaction was created
   */
  created: string;

  /**
   * Transaction descriptor
   */
  descriptor: string;

  /**
   * Transfer direction
   */
  direction: 'CREDIT' | 'DEBIT';

  /**
   * List of transaction events
   */
  events: Array<Payment.Event>;

  /**
   * PAYMENT - Payment Transaction
   */
  family: 'PAYMENT';

  /**
   * Financial account token
   */
  financial_account_token: string;

  /**
   * Transfer method
   */
  method: 'ACH_NEXT_DAY' | 'ACH_SAME_DAY' | 'WIRE' | 'STABLECOIN';

  /**
   * Method-specific attributes
   */
  method_attributes:
    | Payment.ACHMethodAttributes
    | Payment.WireMethodAttributes
    | Payment.StablecoinMethodAttributes;

  /**
   * Pending amount in cents
   */
  pending_amount: number;

  /**
   * Account tokens related to a payment transaction
   */
  related_account_tokens: Payment.RelatedAccountTokens | null;

  /**
   * Transaction result
   */
  result: 'APPROVED' | 'DECLINED';

  /**
   * Settled amount in cents
   */
  settled_amount: number;

  /**
   * Transaction source
   */
  source: 'LITHIC' | 'EXTERNAL' | 'CUSTOMER';

  /**
   * The status of the transaction
   */
  status: 'PENDING' | 'SETTLED' | 'DECLINED' | 'REVERSED' | 'CANCELED' | 'RETURNED';

  /**
   * ISO 8601 timestamp of when the transaction was last updated
   */
  updated: string;

  /**
   * Token of the blockchain recipient the payout is sent to
   */
  blockchain_recipient_token?: string | null;

  /**
   * Currency of the transaction in ISO 4217 format
   */
  currency?: string;

  /**
   * Expected release date for the transaction
   */
  expected_release_date?: string | null;

  /**
   * External bank account token
   */
  external_bank_account_token?: string | null;

  /**
   * Key-value pairs for tagging resources. Tags allow you to associate arbitrary
   * metadata with a resource for your own purposes. A resource can have at most 50
   * tags, with keys up to 40 characters and values up to 500 characters
   */
  tags?: { [key: string]: string };

  type?:
    | 'ORIGINATION_CREDIT'
    | 'ORIGINATION_DEBIT'
    | 'RECEIPT_CREDIT'
    | 'RECEIPT_DEBIT'
    | 'WIRE_INBOUND_PAYMENT'
    | 'WIRE_INBOUND_ADMIN'
    | 'WIRE_OUTBOUND_PAYMENT'
    | 'WIRE_OUTBOUND_ADMIN'
    | 'WIRE_INBOUND_DRAWDOWN_REQUEST'
    | 'STABLECOIN_INBOUND'
    | 'STABLECOIN_OUTBOUND';

  /**
   * User-defined identifier
   */
  user_defined_id?: string | null;
}

export namespace Payment {
  /**
   * Note: Inbound wire transfers are coming soon (availability varies by partner
   * bank). Wire-related fields below are a preview. To learn more, contact your
   * customer success manager.
   *
   * Payment Event
   */
  export interface Event {
    /**
     * Globally unique identifier.
     */
    token: string;

    /**
     * Amount of the financial event that has been settled in the currency's smallest
     * unit (e.g., cents).
     */
    amount: number;

    /**
     * Date and time when the financial event occurred. UTC time zone.
     */
    created: string;

    /**
     * APPROVED financial events were successful while DECLINED financial events were
     * declined by user, Lithic, or the network.
     */
    result: 'APPROVED' | 'DECLINED';

    /**
     * Note: Inbound wire transfers are coming soon (availability varies by partner
     * bank). Wire-related event types below are a preview. To learn more, contact your
     * customer success manager.
     *
     * Event types:
     *
     * ACH events:
     *
     * - `ACH_ORIGINATION_INITIATED` - ACH origination received and pending
     *   approval/release from an ACH hold.
     * - `ACH_ORIGINATION_REVIEWED` - ACH origination has completed the review process.
     * - `ACH_ORIGINATION_SUBMITTED` - ACH origination file has been submitted and is
     *   awaiting acknowledgement from the Federal Reserve.
     * - `ACH_ORIGINATION_CANCELLED` - ACH origination has been cancelled.
     * - `ACH_ORIGINATION_PROCESSED` - ACH origination has been processed and sent to
     *   the Federal Reserve.
     * - `ACH_ORIGINATION_SETTLED` - ACH origination has settled.
     * - `ACH_ORIGINATION_RELEASED` - ACH origination released from pending to
     *   available balance.
     * - `ACH_ORIGINATION_REJECTED` - ACH origination was rejected and will not settle.
     * - `ACH_RECEIPT_PROCESSED` - ACH receipt pending release from an ACH holder.
     * - `ACH_RECEIPT_SETTLED` - ACH receipt funds have settled.
     * - `ACH_RECEIPT_RELEASED` - ACH receipt released from pending to available
     *   balance.
     * - `ACH_RECEIPT_RELEASED_EARLY` - ACH receipt released early from pending to
     *   available balance.
     * - `ACH_RETURN_INITIATED` - ACH initiated return for an ACH receipt.
     * - `ACH_RETURN_PROCESSED` - ACH receipt returned by the Receiving Depository
     *   Financial Institution.
     * - `ACH_RETURN_SETTLED` - ACH return settled by the Receiving Depository
     *   Financial Institution.
     * - `ACH_RETURN_REJECTED` - ACH return was rejected by the Receiving Depository
     *   Financial Institution.
     *
     * Wire transfer events:
     *
     * - `WIRE_TRANSFER_INBOUND_RECEIVED` - Inbound wire transfer received from the
     *   Federal Reserve and pending release to available balance.
     * - `WIRE_TRANSFER_INBOUND_SETTLED` - Inbound wire transfer funds released from
     *   pending to available balance.
     * - `WIRE_TRANSFER_INBOUND_BLOCKED` - Inbound wire transfer blocked and funds
     *   frozen for regulatory review.
     *
     * Wire return events:
     *
     * - `WIRE_RETURN_OUTBOUND_INITIATED` - Outbound wire return initiated to return
     *   funds from an inbound wire transfer.
     * - `WIRE_RETURN_OUTBOUND_SENT` - Outbound wire return sent to the Federal Reserve
     *   and pending acceptance.
     * - `WIRE_RETURN_OUTBOUND_SETTLED` - Outbound wire return accepted by the Federal
     *   Reserve and funds returned to sender.
     * - `WIRE_RETURN_OUTBOUND_REJECTED` - Outbound wire return rejected by the Federal
     *   Reserve.
     *
     * Stablecoin events:
     *
     * - `STABLECOIN_RECEIVED` - Stablecoin pay-in received on-chain and pending
     *   release to available balance.
     * - `STABLECOIN_INITIATED` - Stablecoin withdrawal initiated, with the funds
     *   placed on hold.
     * - `STABLECOIN_REVIEWED` - Stablecoin pay-in or withdrawal has completed the
     *   review process.
     * - `STABLECOIN_SENT` - Stablecoin withdrawal accepted for on-chain submission to
     *   the destination address, and pending confirmation.
     * - `STABLECOIN_SETTLED` - Stablecoin pay-in funds released to available balance,
     *   or stablecoin withdrawal confirmed on-chain.
     * - `STABLECOIN_REJECTED` - Stablecoin withdrawal failed and the hold placed at
     *   initiation has been reversed.
     */
    type:
      | 'ACH_ORIGINATION_CANCELLED'
      | 'ACH_ORIGINATION_INITIATED'
      | 'ACH_ORIGINATION_PROCESSED'
      | 'ACH_ORIGINATION_REJECTED'
      | 'ACH_ORIGINATION_RELEASED'
      | 'ACH_ORIGINATION_REVIEWED'
      | 'ACH_ORIGINATION_SETTLED'
      | 'ACH_ORIGINATION_SUBMITTED'
      | 'ACH_RECEIPT_PROCESSED'
      | 'ACH_RECEIPT_RELEASED'
      | 'ACH_RECEIPT_RELEASED_EARLY'
      | 'ACH_RECEIPT_SETTLED'
      | 'ACH_RETURN_INITIATED'
      | 'ACH_RETURN_PROCESSED'
      | 'ACH_RETURN_REJECTED'
      | 'ACH_RETURN_SETTLED'
      | 'WIRE_TRANSFER_INBOUND_RECEIVED'
      | 'WIRE_TRANSFER_INBOUND_SETTLED'
      | 'WIRE_TRANSFER_INBOUND_BLOCKED'
      | 'WIRE_RETURN_OUTBOUND_INITIATED'
      | 'WIRE_RETURN_OUTBOUND_SENT'
      | 'WIRE_RETURN_OUTBOUND_SETTLED'
      | 'WIRE_RETURN_OUTBOUND_REJECTED'
      | 'STABLECOIN_RECEIVED'
      | 'STABLECOIN_INITIATED'
      | 'STABLECOIN_REVIEWED'
      | 'STABLECOIN_SENT'
      | 'STABLECOIN_SETTLED'
      | 'STABLECOIN_REJECTED';

    /**
     * More detailed reasons for the event
     */
    detailed_results?: Array<
      | 'APPROVED'
      | 'DECLINED'
      | 'FUNDS_INSUFFICIENT'
      | 'ACCOUNT_INVALID'
      | 'PROGRAM_TRANSACTION_LIMIT_EXCEEDED'
      | 'PROGRAM_DAILY_LIMIT_EXCEEDED'
      | 'PROGRAM_MONTHLY_LIMIT_EXCEEDED'
    >;

    /**
     * Payment event external ID. For ACH transactions, this is the ACH trace number.
     * For inbound wire transfers, this is the IMAD (Input Message Accountability
     * Data). For stablecoin payments, this is the on-chain transaction hash of the
     * transfer; it is present on events that reflect on-chain activity and null on
     * internal lifecycle events.
     */
    external_id?: string | null;
  }

  export interface ACHMethodAttributes {
    /**
     * SEC code for ACH transaction
     */
    sec_code: 'CCD' | 'PPD' | 'WEB' | 'TEL' | 'CIE' | 'CTX';

    /**
     * Number of days the ACH transaction is on hold
     */
    ach_hold_period?: number | null;

    /**
     * Addenda information
     */
    addenda?: string | null;

    /**
     * Company ID for the ACH transaction
     */
    company_id?: string | null;

    /**
     * Value to override the configured company name with. Can only be used if allowed
     * to override
     */
    override_company_name?: string | null;

    /**
     * Receipt routing number
     */
    receipt_routing_number?: string | null;

    /**
     * Name of the recipient on ACH receipts. Reflects the originating bank's record
     */
    recipient_name?: string | null;

    /**
     * Number of retries attempted
     */
    retries?: number | null;

    /**
     * Return reason code if the transaction was returned
     */
    return_reason_code?: string | null;

    /**
     * Trace numbers for the ACH transaction
     */
    trace_numbers?: Array<string>;
  }

  export interface WireMethodAttributes {
    /**
     * Type of wire message
     */
    wire_message_type: string | null;

    /**
     * Type of wire transfer
     */
    wire_network: 'FEDWIRE' | 'SWIFT';

    creditor?: AccountActivityAPI.WirePartyDetails;

    debtor?: AccountActivityAPI.WirePartyDetails;

    /**
     * Point to point reference identifier, as assigned by the instructing party, used
     * for tracking the message through the Fedwire system
     */
    message_id?: string | null;

    /**
     * Payment details or invoice reference
     */
    remittance_information?: string | null;
  }

  export interface StablecoinMethodAttributes {
    /**
     * Blockchain the stablecoin transfer settled on
     */
    chain: string;

    /**
     * On-chain transaction hash of the transfer. Null until the transfer has settled
     * on chain
     */
    transaction_hash?: string | null;
  }

  /**
   * Account tokens related to a payment transaction
   */
  export interface RelatedAccountTokens {
    /**
     * Globally unique identifier for the account
     */
    account_token: string | null;

    /**
     * Globally unique identifier for the business account
     */
    business_account_token: string | null;
  }
}

/**
 * Payment transaction
 */
export interface PaymentCreateResponse extends Payment {
  /**
   * Balance
   */
  balance?: BalancesAPI.Balance;
}

/**
 * Payment transaction
 */
export interface PaymentCreateStablecoinResponse extends Payment {
  /**
   * Balance
   */
  balance?: BalancesAPI.Balance;
}

/**
 * Payment transaction
 */
export interface PaymentRetryResponse extends Payment {
  /**
   * Balance
   */
  balance?: BalancesAPI.Balance;
}

export interface PaymentSimulateActionResponse {
  /**
   * Debugging Request Id
   */
  debugging_request_id: string;

  /**
   * Request Result
   */
  result: 'APPROVED' | 'DECLINED';

  /**
   * Transaction Event Token
   */
  transaction_event_token: string;
}

export interface PaymentSimulateReceiptResponse {
  /**
   * Debugging Request Id
   */
  debugging_request_id: string;

  /**
   * Request Result
   */
  result: 'APPROVED' | 'DECLINED';

  /**
   * Transaction Event Token
   */
  transaction_event_token: string;
}

export interface PaymentSimulateReleaseResponse {
  /**
   * Debugging Request Id
   */
  debugging_request_id: string;

  /**
   * Request Result
   */
  result: 'APPROVED' | 'DECLINED';

  /**
   * Transaction Event Token
   */
  transaction_event_token: string;
}

export interface PaymentSimulateReturnResponse {
  /**
   * Debugging Request Id
   */
  debugging_request_id: string;

  /**
   * Request Result
   */
  result: 'APPROVED' | 'DECLINED';

  /**
   * Transaction Event Token
   */
  transaction_event_token: string;
}

export interface PaymentCreateParams {
  amount: number;

  external_bank_account_token: string;

  financial_account_token: string;

  method: 'ACH_NEXT_DAY' | 'ACH_SAME_DAY';

  method_attributes: PaymentCreateParams.MethodAttributes;

  type: 'COLLECTION' | 'PAYMENT';

  /**
   * Customer-provided token that will serve as an idempotency token. This token will
   * become the transaction token.
   */
  token?: string;

  /**
   * Optional hold to settle when this payment is initiated.
   */
  hold?: PaymentCreateParams.Hold;

  memo?: string;

  user_defined_id?: string;
}

export namespace PaymentCreateParams {
  export interface MethodAttributes {
    sec_code: 'CCD' | 'PPD' | 'WEB';

    /**
     * Number of days to hold the ACH payment
     */
    ach_hold_period?: number;

    addenda?: string | null;

    /**
     * Value to override the configured company name with. Can only be used if allowed
     * to override
     */
    override_company_name?: string | null;
  }

  /**
   * Optional hold to settle when this payment is initiated.
   */
  export interface Hold {
    /**
     * Token of the hold to settle when this payment is initiated.
     */
    token: string;
  }
}

export interface PaymentListParams extends CursorPageParams {
  account_token?: string;

  /**
   * Date string in RFC 3339 format. Only entries created on or after the specified
   * time will be included. UTC time zone.
   */
  begin?: string;

  business_account_token?: string;

  category?: 'ACH' | 'STABLECOIN';

  /**
   * Date string in RFC 3339 format. Only entries created before the specified time
   * will be included. UTC time zone.
   */
  end?: string;

  financial_account_token?: string;

  result?: 'APPROVED' | 'DECLINED';

  status?: 'DECLINED' | 'PENDING' | 'RETURNED' | 'REVERSED' | 'SETTLED';
}

export interface PaymentCreateStablecoinParams {
  /**
   * Payout amount in cents
   */
  amount: number;

  /**
   * Token of the blockchain recipient to send the payout to. The recipient must be
   * in the `ENABLED` verification state
   */
  blockchain_recipient_token: string;

  /**
   * Token of the financial account the payout is funded from
   */
  financial_account_token: string;

  /**
   * Direction of the payment. Stablecoin supports payouts only
   */
  type: 'PAYMENT';

  /**
   * Customer-provided token that will serve as an idempotency token. This token will
   * become the transaction token
   */
  token?: string;

  /**
   * Optional hold to settle when this payout is initiated
   */
  hold?: PaymentCreateStablecoinParams.Hold;

  /**
   * Memo recorded on the payout. Defaults to `Stablecoin payout on <chain>` when
   * omitted
   */
  memo?: string;
}

export namespace PaymentCreateStablecoinParams {
  /**
   * Optional hold to settle when this payout is initiated
   */
  export interface Hold {
    /**
     * Token of the hold to settle when this payout is initiated
     */
    token: string;
  }
}

export interface PaymentRetryParams {
  /**
   * Settlement speed to retry the payment at. Defaults to the original payment's
   * method. An `ACH_SAME_DAY` retry is rejected if the payment is for $1,000,000.00
   * or more, or if it is submitted after the same day ACH cutoff
   */
  method?: 'ACH_NEXT_DAY' | 'ACH_SAME_DAY';
}

export interface PaymentReturnParams {
  /**
   * Globally unique identifier for the financial account
   */
  financial_account_token: string;

  /**
   * ACH return reason code indicating the reason for returning the payment.
   * Supported codes include R01-R53 and R80-R85. For a complete list of return codes
   * and their meanings, see
   * [ACH Return Reasons](https://docs.lithic.com/docs/ach-overview#ach-return-reasons)
   */
  return_reason_code: string;

  /**
   * Optional additional information about the return. Limited to 44 characters
   */
  addenda?: string | null;

  /**
   * Date of death in YYYY-MM-DD format. Required when using return codes **R14**
   * (representative payee deceased) or **R15** (beneficiary or account holder
   * deceased)
   */
  date_of_death?: string | null;

  /**
   * Optional memo for the return. Limited to 10 characters
   */
  memo?: string | null;
}

export interface PaymentSimulateActionParams {
  /**
   * Event Type
   */
  event_type:
    | 'ACH_ORIGINATION_REVIEWED'
    | 'ACH_ORIGINATION_SUBMITTED'
    | 'ACH_ORIGINATION_RELEASED'
    | 'ACH_ORIGINATION_PROCESSED'
    | 'ACH_ORIGINATION_SETTLED'
    | 'ACH_RECEIPT_SETTLED'
    | 'ACH_RECEIPT_RELEASED'
    | 'ACH_RECEIPT_RELEASED_EARLY'
    | 'ACH_RETURN_INITIATED'
    | 'ACH_RETURN_PROCESSED'
    | 'ACH_RETURN_SETTLED'
    | 'STABLECOIN_REVIEWED';

  /**
   * Date of Death for ACH Return
   */
  date_of_death?: string;

  /**
   * Decline reason
   */
  decline_reason?:
    | 'PROGRAM_TRANSACTION_LIMIT_EXCEEDED'
    | 'PROGRAM_DAILY_LIMIT_EXCEEDED'
    | 'PROGRAM_MONTHLY_LIMIT_EXCEEDED';

  /**
   * Return Addenda
   */
  return_addenda?: string;

  /**
   * Return Reason Code
   */
  return_reason_code?: string;
}

export interface PaymentSimulateReceiptParams {
  /**
   * Customer-generated payment token used to uniquely identify the simulated payment
   */
  token: string;

  /**
   * Amount
   */
  amount: number;

  /**
   * Financial Account Token
   */
  financial_account_token: string;

  /**
   * Receipt Type
   */
  receipt_type: 'RECEIPT_CREDIT' | 'RECEIPT_DEBIT';

  /**
   * Memo
   */
  memo?: string;
}

export interface PaymentSimulateReleaseParams {
  /**
   * Payment Token
   */
  payment_token: string;
}

export interface PaymentSimulateReturnParams {
  /**
   * Payment Token
   */
  payment_token: string;

  /**
   * Return Reason Code
   */
  return_reason_code?: string;
}

export declare namespace Payments {
  export {
    type Payment as Payment,
    type PaymentCreateResponse as PaymentCreateResponse,
    type PaymentCreateStablecoinResponse as PaymentCreateStablecoinResponse,
    type PaymentRetryResponse as PaymentRetryResponse,
    type PaymentSimulateActionResponse as PaymentSimulateActionResponse,
    type PaymentSimulateReceiptResponse as PaymentSimulateReceiptResponse,
    type PaymentSimulateReleaseResponse as PaymentSimulateReleaseResponse,
    type PaymentSimulateReturnResponse as PaymentSimulateReturnResponse,
    type PaymentsCursorPage as PaymentsCursorPage,
    type PaymentCreateParams as PaymentCreateParams,
    type PaymentListParams as PaymentListParams,
    type PaymentCreateStablecoinParams as PaymentCreateStablecoinParams,
    type PaymentRetryParams as PaymentRetryParams,
    type PaymentReturnParams as PaymentReturnParams,
    type PaymentSimulateActionParams as PaymentSimulateActionParams,
    type PaymentSimulateReceiptParams as PaymentSimulateReceiptParams,
    type PaymentSimulateReleaseParams as PaymentSimulateReleaseParams,
    type PaymentSimulateReturnParams as PaymentSimulateReturnParams,
  };
}
