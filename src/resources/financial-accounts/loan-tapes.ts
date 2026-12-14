// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as LoanTapesAPI from './loan-tapes';
import * as FinancialAccountsAPI from './financial-accounts';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class LoanTapes extends APIResource {
  /**
   * Get a specific loan tape for a given financial account.
   *
   * @example
   * ```ts
   * const loanTape =
   *   await client.financialAccounts.loanTapes.retrieve(
   *     'loan_tape_token',
   *     {
   *       financial_account_token:
   *         '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     },
   *   );
   * ```
   */
  retrieve(
    loanTapeToken: string,
    params: LoanTapeRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<LoanTape> {
    const { financial_account_token } = params;
    return this._client.get(
      path`/v1/financial_accounts/${financial_account_token}/loan_tapes/${loanTapeToken}`,
      options,
    );
  }

  /**
   * List the loan tapes for a given financial account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const loanTape of client.financialAccounts.loanTapes.list(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    financialAccountToken: string,
    query: LoanTapeListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<LoanTapesCursorPage, LoanTape> {
    return this._client.getAPIList(
      path`/v1/financial_accounts/${financialAccountToken}/loan_tapes`,
      CursorPage<LoanTape>,
      { query, ...options },
    );
  }
}

export type LoanTapesCursorPage = CursorPage<LoanTape>;

export interface CategoryBalances {
  fees: number;

  interest: number;

  principal: number;
}

export interface LoanTape {
  /**
   * Globally unique identifier for a loan tape
   */
  token: string;

  account_standing: LoanTape.AccountStanding;

  /**
   * Amount of credit available to spend in cents
   */
  available_credit: number;

  balances: LoanTape.Balances;

  /**
   * Timestamp of when the loan tape was created
   */
  created: string;

  /**
   * For prepay accounts, this is the minimum prepay balance that must be maintained.
   * For charge card accounts, this is the maximum credit balance extended by a
   * lender
   */
  credit_limit: number;

  /**
   * Globally unique identifier for a credit product
   */
  credit_product_token: string;

  /**
   * 3-character alphabetic ISO 4217 code for the currency of the loan tape
   */
  currency: string;

  /**
   * Date of transactions that this loan tape covers
   */
  date: string;

  day_totals: FinancialAccountsAPI.StatementTotals;

  /**
   * Balance at the end of the day
   */
  ending_balance: number;

  /**
   * Excess credits in the form of provisional credits, payments, or purchase
   * refunds. If positive, the account is in net credit state with no outstanding
   * balances. An overpayment could land an account in this state
   */
  excess_credits: number;

  /**
   * Globally unique identifier for a financial account
   */
  financial_account_token: string;

  interest_details: LoanTape.InterestDetails | null;

  minimum_payment_balance: LoanTape.MinimumPaymentBalance;

  payment_allocation: LoanTape.PaymentAllocation;

  /**
   * Allocation of payments only, excluding credits
   */
  payment_only_allocation: LoanTape.PaymentOnlyAllocation | null;

  period_totals: FinancialAccountsAPI.StatementTotals;

  previous_statement_balance: LoanTape.PreviousStatementBalance;

  /**
   * Balance at the start of the day
   */
  starting_balance: number;

  /**
   * Timestamp of when the loan tape was updated
   */
  updated: string;

  /**
   * Version number of the loan tape. This starts at 1
   */
  version: number;

  ytd_totals: FinancialAccountsAPI.StatementTotals;

  /**
   * Day of the billing period that this loan tape covers, starting at 1
   */
  day_of_period?: number | null;

  /**
   * Interest tier to which this account belongs to
   */
  tier?: string | null;
}

export namespace LoanTape {
  export interface AccountStanding {
    /**
     * Number of consecutive full payments made
     */
    consecutive_full_payments_made: number;

    /**
     * Number of consecutive minimum payments made
     */
    consecutive_minimum_payments_made: number;

    /**
     * Number of consecutive minimum payments missed
     */
    consecutive_minimum_payments_missed: number;

    /**
     * Number of days past due
     */
    days_past_due: number;

    /**
     * Information about the financial account state
     */
    financial_account_state: AccountStanding.FinancialAccountState;

    /**
     * Whether the account currently has grace or not
     */
    has_grace: boolean;

    /**
     * Current overall period number
     */
    period_number: number;

    period_state: 'STANDARD' | 'PROMO' | 'PENALTY';
  }

  export namespace AccountStanding {
    /**
     * Information about the financial account state
     */
    export interface FinancialAccountState {
      /**
       * Status of the financial account
       */
      status: 'OPEN' | 'CLOSED' | 'SUSPENDED' | 'PENDING';

      /**
       * Substatus for the financial account
       */
      substatus?:
        | 'CHARGED_OFF_DELINQUENT'
        | 'CHARGED_OFF_FRAUD'
        | 'END_USER_REQUEST'
        | 'BANK_REQUEST'
        | 'DELINQUENT'
        | 'INTEREST_AND_FEES_PAUSED'
        | null;
    }
  }

  export interface Balances {
    /**
     * Amount due for the prior billing cycle. Any amounts not fully paid off on this
     * due date will be considered past due the next day
     */
    due: LoanTapesAPI.CategoryBalances;

    /**
     * Amount due for the current billing cycle. Any amounts not paid off by early
     * payments or credits will be considered due at the end of the current billing
     * period
     */
    next_statement_due: LoanTapesAPI.CategoryBalances;

    /**
     * Amount not paid off on previous due dates
     */
    past_due: LoanTapesAPI.CategoryBalances;

    /**
     * Amount due for the past billing cycles.
     */
    past_statements_due: LoanTapesAPI.CategoryBalances;

    /**
     * Amounts converted into installment plans
     */
    installments?: LoanTapesAPI.CategoryBalances | null;
  }

  export interface InterestDetails {
    actual_interest_charged: number | null;

    daily_balance_amounts: FinancialAccountsAPI.CategoryDetails;

    effective_apr: FinancialAccountsAPI.CategoryDetails;

    interest_calculation_method: 'DAILY' | 'AVERAGE_DAILY';

    interest_for_period: FinancialAccountsAPI.CategoryDetails;

    prime_rate: string | null;

    minimum_interest_charged?: number | null;
  }

  export interface MinimumPaymentBalance {
    amount: number;

    remaining: number;
  }

  export interface PaymentAllocation {
    fee_details: FinancialAccountsAPI.CategoryDetails | null;

    /**
     * Amount allocated to fees in cents
     */
    fees: number;

    /**
     * Amount allocated to interest in cents
     */
    interest: number;

    interest_details: FinancialAccountsAPI.CategoryDetails | null;

    /**
     * Amount allocated to principal in cents
     */
    principal: number;

    principal_details: FinancialAccountsAPI.CategoryDetails | null;
  }

  /**
   * Allocation of payments only, excluding credits
   */
  export interface PaymentOnlyAllocation {
    fee_details: FinancialAccountsAPI.CategoryDetails | null;

    /**
     * Amount allocated to fees in cents
     */
    fees: number;

    /**
     * Amount allocated to interest in cents
     */
    interest: number;

    interest_details: FinancialAccountsAPI.CategoryDetails | null;

    /**
     * Amount allocated to principal in cents
     */
    principal: number;

    principal_details: FinancialAccountsAPI.CategoryDetails | null;
  }

  export interface PreviousStatementBalance {
    amount: number;

    remaining: number;
  }
}

export interface LoanTapeRetrieveParams {
  /**
   * Globally unique identifier for financial account.
   */
  financial_account_token: string;
}

export interface LoanTapeListParams extends CursorPageParams {
  /**
   * Date string in RFC 3339 format. Only entries created on or after the specified
   * date will be included.
   */
  begin?: string;

  /**
   * Date string in RFC 3339 format. Only entries created before the specified date
   * will be included.
   */
  end?: string;
}

export declare namespace LoanTapes {
  export {
    type CategoryBalances as CategoryBalances,
    type LoanTape as LoanTape,
    type LoanTapesCursorPage as LoanTapesCursorPage,
    type LoanTapeRetrieveParams as LoanTapeRetrieveParams,
    type LoanTapeListParams as LoanTapeListParams,
  };
}
