import gulp from "gulp";
import dartSass from "sass";
import gulpSass from "gulp-sass";
import imagemin from "gulp-imagemin";
import uglify from "gulp-uglify";
import rename from "gulp-rename";

const sass = gulpSass(dartSass);

const paths = {
  styles: {
    src: "src/scss/**/*.scss",
    dest: "dist/css",
  },
  scripts: {
    src: "src/js/**/*.js",
    dest: "dist/js",
  },
  images: {
    src: "src/images/**/*.{jpg,jpeg,png,svg,gif}",
    dest: "dist/images",
  },
};

export function compilaSass() {
  return gulp
    .src(paths.styles.src)
    .pipe(sass({ outputStyle: "compressed" }).on("error", sass.logError))
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(paths.styles.dest));
}

export function minificaJS() {
  return gulp
    .src(paths.scripts.src)
    .pipe(uglify())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(paths.scripts.dest));
}

export function otimizaImagens() {
  return gulp
    .src(paths.images.src)
    .pipe(imagemin())
    .pipe(gulp.dest(paths.images.dest));
}

export function watchFiles() {
  gulp.watch(paths.styles.src, compilaSass);
  gulp.watch(paths.scripts.src, minificaJS);
  gulp.watch(paths.images.src, otimizaImagens);
}

export default gulp.series(compilaSass, minificaJS, otimizaImagens);
