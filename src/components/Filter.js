import React from 'react';

function Filter(props) {
  return (
    <div className="filter">
      <div className="result">
        تعداد محصولات: {(props.count)} محصول
      </div>
      <div className="sort">
        <div className="sort-title">مرتب سازی بر اساس</div>
        <div className="form-checkbox">
          <div className="form-group">
            <input type="radio" value="asc" name="radiovalues" onChange={props.sortProducts} />
            <label>جدید ترین محصولات</label>
          </div>
          <div className="form-group">
            <input type="radio" value="desc" name="radiovalues" onChange={props.sortProducts} />
            <label>قدیمی ترین محصولات</label>
          </div>
        </div>
      </div>
      <div className="brand">
        برندها
        <select value={props.brand} onChange={props.filterProducts}>
          <option value="" key="">همه</option>
          <option value="samsung" key="">سامسونگ</option>
          <option value="iphone" key="">آیفون</option>
          <option value="motorola" key="">موتورولا</option>
          <option value="blackberry" key="">بلک بری</option>
          <option value="lg" key="">ال جی</option>
          <option value="sony" key="">سونی</option>
        </select>
      </div>
    </div>
  );
}

export default Filter;
