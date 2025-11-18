/**
 * 資料庫接口 - 定義資料庫操作的標準接口
 */

export class DatabaseInterface {
  /**
   * 初始化資料庫
   */
  init() {
    throw new Error('Method not implemented');
  }

  /**
   * 儲存商品
   * @param {array} products - 商品陣列
   * @param {string} source - 來源
   */
  save(products, source) {
    throw new Error('Method not implemented');
  }

  /**
   * 查詢商品
   * @param {object} filters - 篩選條件
   */
  query(filters) {
    throw new Error('Method not implemented');
  }

  /**
   * 取得所有商品
   */
  getAll() {
    throw new Error('Method not implemented');
  }

  /**
   * 取得統計資料
   */
  getStats() {
    throw new Error('Method not implemented');
  }

  /**
   * 清空資料庫
   */
  clear() {
    throw new Error('Method not implemented');
  }
}
