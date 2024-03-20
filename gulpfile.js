"use strict";

// Load plugins
var autoprefixer = require("gulp-autoprefixer");
var browsersync = require("browser-sync").create();
var cleanCSS = require("gulp-clean-css");
var del = require("del");
var gulp = require("gulp");
var header = require("gulp-header");
var merge = require("merge-stream");
var plumber = require("gulp-plumber");
var rename = require("gulp-rename");
var sass = require("gulp-sass");
var uglify = require("gulp-uglify-es").default;
var concat = require('gulp-concat');
var cssMin = require('gulp-css');


/*
const historyApiFallback = require('connect-history-api-fallback')

gulp.task('browser-sync', function(){
    browserSync.init(null,{
        open: false,
        server: {
            baseDir: 'dist',
            middleware: [ historyApiFallback() ]
        }
    });
});

.pipe(browserSync.reload({
    stream: true
}));*/

gulp.task('html', function(done){
    gulp.src(['./src/**/**/**/**/*.html','./src/index.html'])
        .pipe(gulp.dest('./dist/'));
    done();
});

// Load package.json for banner
//const pkg = require('./package.json');

// Set the banner content

/*
// BrowserSync
function browserSync(done) {
  browsersync.init({
    server: {
      baseDir: "./"
    },
    port: 63342
  });
  done();
}

// BrowserSync reload
function browserSyncReload(done) {
  browsersync.reload();
  done();
}
*/


//function js() {
  //  return gulp
    //    .src(['./src/app/dashboard/**/**/**/*.js'])
      /*  .pipe(concat('nrpro.min.js'))
        .pipe(uglify())
        .pipe(gulp.dest('./dist'));
}*/


// Bring third party dependencies from node_modules into vendor directory
function modules() {
    // Bootstrap JS
    var bootstrapJS = gulp.src('./node_modules/bootstrap/dist/js/*')
        .pipe(gulp.dest('./vendor/bootstrap/js'));
    // Bootstrap SCSS
    var bootstrapSCSS = gulp.src('./node_modules/bootstrap/scss/**/*')
        .pipe(gulp.dest('./vendor/bootstrap/scss'));
    // dataTables
    var dataTables = gulp.src([
        './node_modules/datatables.net/js/*.js',
        './node_modules/datatables.net-bs4/js/*.js',
        './node_modules/datatables.net-bs4/css/*.css'
    ])
        .pipe(gulp.dest('./vendor/datatables'));
    // Font Awesome
    var fontAwesome = gulp.src('./node_modules/@fortawesome/**/*')
        .pipe(gulp.dest('./vendor'));
    // jQuery Easing
    var jqueryEasing = gulp.src('./node_modules/jquery.easing/*.js')
        .pipe(gulp.dest('./vendor/jquery-easing'));
    // jQuery
    var jquery = gulp.src([
        './node_modules/jquery/dist/*',
        '!./node_modules/jquery/dist/core.js'
    ])
        .pipe(gulp.dest('./vendor/jquery'));

    var angular=gulp.src([
        './node_modules/angular/*.js',
        '!./node_modules/angular/index.js'
    ])
        .pipe(gulp.dest('./vendor/angular'));

    var angularUiRouter=gulp.src([
        './node_modules/angular-ui-router/release/*.js'
    ])
        .pipe(gulp.dest('./vendor/angular-ui-router'));

    var d3=gulp.src([
        './node_modules/d3/*.js',
        '!./node_modules/d3/package.js'
    ])
        .pipe(gulp.dest('./vendor/d3'));

    return merge(bootstrapJS, bootstrapSCSS, dataTables, fontAwesome, jquery,
        jqueryEasing,angular,angularUiRouter,d3);
}



gulp.task('js',function (done) {
    gulp
        .src(['./src/**/**/**/**/**/*.js'])
        .pipe(concat('nrpro.min.js'))
        .pipe(uglify())
        .on('error', function(err) { console.log(err); })
        .pipe(gulp.dest('./dist'));
    done();
});

//function scss() {
  //return gulp
//    .src("./src/scss/**/*.scss")
    /*.pipe(plumber())
    .pipe(sass({
      outputStyle: "expanded",
      includePaths: "./node_modules",
    }))
    .on("error", sass.logError)
    .pipe(gulp.dest("./src/css"));
}*/



gulp.task('scss',function () {
    gulp
        .src("./src/scss/**/*.scss")
        .pipe(plumber())
        .pipe(sass({
            outputStyle: "expanded",
            includePaths: "./node_modules",
        }))
        .on("error", sass.logError)
        .pipe(gulp.dest("./src/css"));
});

// CSS task
/*
function css() {
    return gulp
        .src(['./src/css/nrpro.css',
            './src/css/app.css'])
        .pipe(concat('app.min.css'))
        .pipe(cssMin())
        .pipe(gulp.dest('./dist'));
}

*/
gulp.task('css',function () {
    gulp
        .src(['./src/css/nrpro.css',
            './src/css/app.css'])
        .pipe(concat('app.min.css'))
        .pipe(cssMin())
        .pipe(gulp.dest('./dist'));

});



//const build = gulp.series(vendor, gulp.parallel(css, js));
//exports.build = build;
/*
exports.js = js;
exports.css = css;
exports.scss = scss;
exports.vendor = modules;
*/
exports.vendor = modules;
//gulp.task('default',['css']);

