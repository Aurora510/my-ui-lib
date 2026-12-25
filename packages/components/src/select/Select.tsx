import type { SelectHTMLAttributes } from 'react';
import { cn } from '@my-ui-kit/utils';
import './select.less';

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** 选择模式：单选 / 多选 */
  type?: 'select-one' | 'select-multiple';
  /** 尺寸 */
  size?: 'small' | 'middle' | 'large';
}

export function Select({
                         type = 'select-one',
                         size = 'middle',
                         disabled,
                         className,
                         children,
                         multiple,
                         ...rest
                       }: SelectProps) {
  const classes = cn(
    'mk-sel',
    // `mk-sel-${type}`,
    `mk-sel-${size}`,
    className,
  );

  // type="select-multiple" 映射到原生 multiple 属性，开启多选列表框
  // 允许显式传 multiple 属性覆盖
  const isMultiple = multiple ?? (type === 'select-multiple');

  return (
    <select
      className={classes}
      disabled={disabled}
      multiple={isMultiple}
      {...rest}
    >
      {children}
    </select>
  );
}

export default Select;
