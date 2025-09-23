import { ITestimonial } from "../../../shared/model/ITestimonial";
import { IHaveClassName } from "../../../types/IHaveClassName";

export interface ITestimonialProps extends IHaveClassName {
  testimonial: ITestimonial;
}
