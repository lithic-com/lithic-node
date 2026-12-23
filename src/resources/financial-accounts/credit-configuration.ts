// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class CreditConfiguration extends APIResource {
  /**
   * Get an Account's credit configuration
   *
   * @example
   * ```ts
   * const financialAccountCreditConfig =
   *   await client.financialAccounts.creditConfiguration.retrieve(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  retrieve(
    financialAccountToken: string,
    options?: RequestOptions,
  ): APIPromise<FinancialAccountCreditConfig> {
    return this._client.get(
      path`/v1/financial_accounts/${financialAccountToken}/credit_configuration`,
      options,
    );
  }

  /**
   * Update an account's credit configuration. A credit product can only be assigned
   * while the financial account is in the `PENDING` state, and it can't be changed
   * once assigned. For charge card programs, assigning a credit product transitions
   * the account to `OPEN`. For revolving credit programs, the account transitions to
   * `OPEN` once it has a credit product, a credit limit, and an interest tier
   * schedule entry in effect
   *
   * @example
   * ```ts
   * const financialAccountCreditConfig =
   *   await client.financialAccounts.creditConfiguration.update(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  update(
    financialAccountToken: string,
    body: CreditConfigurationUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FinancialAccountCreditConfig> {
    return this._client.patch(path`/v1/financial_accounts/${financialAccountToken}/credit_configuration`, {
      body,
      ...options,
    });
  }
}

export interface FinancialAccountCreditConfig {
  /**
   * Globally unique identifier for the account
   */
  account_token: string;

  auto_collection_configuration: FinancialAccountCreditConfig.AutoCollectionConfiguration;

  credit_limit: number | null;

  /**
   * Globally unique identifier for the credit product
   */
  credit_product_token: string | null;

  external_bank_account_token: string | null;

  /**
   * Tier assigned to the financial account
   */
  tier: string | null;
}

export namespace FinancialAccountCreditConfig {
  export interface AutoCollectionConfiguration {
    /**
     * If auto collection is enabled for this account
     */
    auto_collection_enabled: boolean;
  }
}

export interface CreditConfigurationUpdateParams {
  auto_collection_configuration?: CreditConfigurationUpdateParams.AutoCollectionConfiguration;

  credit_limit?: number;

  /**
   * Globally unique identifier for the credit product. This can only be set while
   * the financial account is in the `PENDING` state. Because assigning a credit
   * product transitions the account to `OPEN`, a credit product can be attached only
   * once; updating it on an account in any other state returns a `403`
   */
  credit_product_token?: string;

  external_bank_account_token?: string;

  /**
   * Tier to assign to a financial account
   */
  tier?: string;
}

export namespace CreditConfigurationUpdateParams {
  export interface AutoCollectionConfiguration {
    /**
     * If auto collection is enabled for this account
     */
    auto_collection_enabled?: boolean;
  }
}

export declare namespace CreditConfiguration {
  export {
    type FinancialAccountCreditConfig as FinancialAccountCreditConfig,
    type CreditConfigurationUpdateParams as CreditConfigurationUpdateParams,
  };
}
