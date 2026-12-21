// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ReportsAPI from '../reports';
import { NetworkTotalsCursorPage } from '../reports';
import { APIPromise } from '../../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class NetworkTotals extends APIResource {
  /**
   * Retrieve a specific network total record by token. Not available in sandbox.
   *
   * @example
   * ```ts
   * const networkTotal =
   *   await client.reports.settlement.networkTotals.retrieve(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  retrieve(token: string, options?: RequestOptions): APIPromise<ReportsAPI.NetworkTotal> {
    return this._client.get(path`/v1/reports/settlement/network_totals/${token}`, options);
  }

  /**
   * List network total records with optional filters. Not available in sandbox.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const networkTotal of client.reports.settlement.networkTotals.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: NetworkTotalListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<NetworkTotalsCursorPage, ReportsAPI.NetworkTotal> {
    return this._client.getAPIList(
      '/v1/reports/settlement/network_totals',
      CursorPage<ReportsAPI.NetworkTotal>,
      { query, ...options },
    );
  }
}

export interface NetworkTotalListParams extends CursorPageParams {
  /**
   * Datetime in RFC 3339 format. Only entries created on or after the specified time
   * will be included. UTC time zone.
   */
  begin?: string;

  /**
   * Datetime in RFC 3339 format. Only entries created before the specified time will
   * be included. UTC time zone.
   */
  end?: string;

  /**
   * Institution ID to filter on.
   */
  institution_id?: string;

  /**
   * Singular Lithic report date to filter on (YYYY-MM-DD). Cannot be populated in
   * conjunction with lithic_report_date_begin or lithic_report_date_end
   */
  lithic_report_date?: string;

  /**
   * Earliest Lithic report date to filter on, inclusive (YYYY-MM-DD)
   */
  lithic_report_date_begin?: string;

  /**
   * Latest Lithic report date to filter on, inclusive (YYYY-MM-DD)
   */
  lithic_report_date_end?: string;

  /**
   * Network to filter on.
   */
  network?: 'ALLPOINT' | 'AMEX' | 'VISA' | 'MASTERCARD' | 'MAESTRO' | 'INTERLINK' | 'MONEYPASS' | 'NYCE';

  /**
   * Singular network report date to filter on (YYYY-MM-DD). Cannot be populated in
   * conjunction with network_report_date_begin, network_report_date_end or the
   * report_date parameters
   */
  network_report_date?: string;

  /**
   * Earliest network report date to filter on, inclusive (YYYY-MM-DD). Cannot be
   * populated in conjunction with the report_date parameters
   */
  network_report_date_begin?: string;

  /**
   * Latest network report date to filter on, inclusive (YYYY-MM-DD). Cannot be
   * populated in conjunction with the report_date parameters
   */
  network_report_date_end?: string;

  /**
   * Deprecated: Use network_report_date. Singular report date to filter on
   * (YYYY-MM-DD). Cannot be populated in conjunction with report_date_begin or
   * report_date_end
   */
  report_date?: string;

  /**
   * Deprecated: Use network_report_date_begin. Earliest report date to filter on,
   * inclusive (YYYY-MM-DD)
   */
  report_date_begin?: string;

  /**
   * Deprecated: Use network_report_date_end. Latest report date to filter on,
   * inclusive (YYYY-MM-DD)
   */
  report_date_end?: string;

  /**
   * Settlement institution ID to filter on.
   */
  settlement_institution_id?: string;
}

export declare namespace NetworkTotals {
  export { type NetworkTotalListParams as NetworkTotalListParams };
}

export { type NetworkTotalsCursorPage };
