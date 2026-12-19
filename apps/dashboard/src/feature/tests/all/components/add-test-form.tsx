import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import * as z from 'zod';
import {FieldGroup, FieldSet} from '@/components/ui/field';
import InputField from '@/components/form/input-field';
import SelectField from '@/components/form/select-field';
import FileUploadField from '@/components/form/file-upload-field';
import {useAppSheet} from '@/store/sheet-store';
import {useEffect} from 'react';
import {useCreateApprovedTest} from '@/api/tests/api';
import {useTeachers} from '@/api/teacher/api';
import {useCourses} from '@/api/course/api';
import {usePaginatedSelect} from '@/hooks/use-paginated-select';
import type {TLecturers} from '@/feature/lecturers/type';
import type {TCourse} from '@/feature/courses/type';

const TestSchema = z.object({
  courseId: z.string().min(1, {
    message: 'المادة مطلوبة'
  }),
  teacherId: z.string().min(1, {
    message: 'الدكتور مطلوب'
  }),
  testDate: z.string().min(1, {
    message: 'التاريخ مطلوب'
  }),
  kind: z.coerce.number<number>().min(0).max(2),
  file: z.custom<File>(value => value instanceof File, {message: 'ملف الاختبار مطلوب'})
});

export type TestFormValues = z.infer<typeof TestSchema>;

const AddTestForm = ({onClose}: {onClose: () => void}) => {
  const {sheet, setSheet} = useAppSheet();

  const form = useForm<TestFormValues>({
    resolver: zodResolver(TestSchema),
    defaultValues: {courseId: '', teacherId: '', testDate: '', kind: 0, file: undefined as unknown as File}
  });

  const {mutate: createTest, isPending} = useCreateApprovedTest();
  const teachers = usePaginatedSelect<TLecturers>(useTeachers, t => t.name);
  const courses = usePaginatedSelect<TCourse>(useCourses, c => c.name);

  const isLoading = isPending || teachers.isFirstLoading || courses.isFirstLoading;

  useEffect(() => {
    if (sheet)
      setSheet({
        ...sheet,
        primaryAction: {
          ...sheet.primaryAction!,
          disabled: isPending,
          text: isPending ? 'جاري الإضافة' : 'إضافة'
        },
        secondaryAction: {
          ...sheet.secondaryAction!,
          disabled: isPending
        }
      });
  }, [isPending]);

  function onSubmit(values: TestFormValues) {
    createTest(
      {
        courseId: values.courseId,
        teacherId: values.teacherId,
        testDate: values.testDate,
        kind: Number(values.kind),
        file: values.file
      },
      {
        onSuccess: () => {
          onClose();
        }
      }
    );
  }

  return (
    <form id='create-test-form' onSubmit={form.handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldGroup>
          <SelectField label='المادة' onLoadMore={courses.loadMore} isLoadingMore={courses.isLoadingMore} control={form.control} register={{name: 'courseId'}} options={courses.options} placeholder={courses.isFirstLoading ? 'جاري التحميل...' : 'اختر المادة'} props={{disabled: isLoading}} />

          <SelectField label='الدكتور' onLoadMore={teachers.loadMore} isLoadingMore={teachers.isLoadingMore} control={form.control} register={{name: 'teacherId'}} options={teachers.options} placeholder={teachers.isFirstLoading ? 'جاري التحميل...' : 'اختر الدكتور'} props={{disabled: isLoading}} />

          <InputField label='التاريخ' control={form.control} register={form.register('testDate')} props={{type: 'date', disabled: isLoading}} />

          <SelectField
            label='نوع الاختبار'
            control={form.control}
            register={{name: 'kind'}}
            options={[
              {label: 'شهري', value: '0'},
              {label: 'نصفي', value: '1'},
              {label: 'نهائي', value: '2'}
            ]}
            placeholder='اختر نوع الاختبار'
            props={{disabled: isLoading}}
          />

          <FileUploadField label='ملف الاختبار' control={form.control} register={{name: 'file'}} accept='image/*,.pdf' />
        </FieldGroup>
      </FieldSet>
    </form>
  );
};

export default AddTestForm;
