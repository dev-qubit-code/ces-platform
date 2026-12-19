import type {TCreateReportBody, TReportResponse} from './type';

export function CreateReportDtoTransform(data: TCreateReportBody): TCreateReportBody {
  return {
    title: data.title,
    description: data.description,
    priority: data.priority
  };
}

export type {TReportResponse};
