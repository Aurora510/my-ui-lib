import type { ReactNode } from 'react';
import {
  DatePicker as AntdDatePicker,
  ConfigProvider,
  type DatePickerProps as AntdDatePickerProps,
} from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { cn } from '@my-ui-kit/utils';
import { colors } from '@my-ui-kit/theme';

export interface DatePickerProps extends AntdDatePickerProps {
  /** 自定义前缀 class */
  prefixCls?: string;
}

type RangePickerProps = React.ComponentProps<typeof AntdDatePicker.RangePicker>;
type TimePickerProps = React.ComponentProps<typeof AntdDatePicker.TimePicker>;

/** 品牌主题 + 中文语言包，统一由内部注入，消费方无需额外配置 */
const brandTheme = {
  token: {
    colorPrimary: colors.primary,
    colorPrimaryHover: colors.primaryHover,
  },
};

function BrandProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider locale={zhCN} theme={brandTheme}>
      {children}
    </ConfigProvider>
  );
}

/**
 * DatePicker 日期选择器
 *
 * 基于 antd DatePicker 封装：
 * - 透传 antd 全部能力（面板、范围选择、快捷项、禁用日期等）
 * - 内置中文语言包（zhCN）+ 品牌主题色（@my-ui-kit/theme）
 * - 统一 class 前缀 `mk-date-picker`，便于样式覆盖
 * - 保留 antd 静态子组件：DatePicker.RangePicker / .TimePicker 等
 */
function DatePickerComponent({
                                className,
                                prefixCls = 'mk-date-picker',
                                ...rest
                              }: DatePickerProps) {
  return (
    <BrandProvider>
      <AntdDatePicker className={cn(prefixCls, className)} {...rest} />
    </BrandProvider>
  );
}

DatePickerComponent.RangePicker = function RangePicker(props: RangePickerProps) {
  return (
    <BrandProvider>
      <AntdDatePicker.RangePicker {...props} />
    </BrandProvider>
  );
};

DatePickerComponent.TimePicker = function TimePicker(props: TimePickerProps) {
  return (
    <BrandProvider>
      <AntdDatePicker.TimePicker {...props} />
    </BrandProvider>
  );
};

export const DatePicker = DatePickerComponent;
export default DatePicker;
