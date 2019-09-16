(function () {
    'use strict';
    var app=angular.module('dashboard', ['ui.router']);
    app.config(['$stateProvider',function($stateProvider) {

            $stateProvider
                .state('root',{
                    url:'',
                    templateUrl:'app/form/form.html',
                    controller:'formController',
                })
                .state('results', {//results
                    url:'/results/:requestId',
                    //in cas of adding nested views: views:{}
                    templateUrl : 'app/dashboard/dashboard.html',
                    controller:"dashboardController",
                    redirectTo: 'results.query',


                    resolve:{
                        resp:['ResultsService','$stateParams' ,function(ResultsService,$stateParams){
                            return ResultsService.getAnnotatedSpectra($stateParams.requestId);
                        }]
                    }
                })
                .state('results.query', {//results
                    url:'/allResults',
                    views:{
                        'allResults':{
                            templateUrl : 'app/dashboard/allResults/allResults-view.html'
                        }
                    }
                })
                .state('results.file',{
                    url:'/:file/:id',//.split(".")[0]
                    views:{
                        'candidates':{
                            templateUrl : 'app/dashboard/singleResult/candidates/candidates-view.html',
                            controller:"candidatesController"
                        },
                        'spectrum':{
                            templateUrl : 'app/dashboard/singleResult/spectrum/spectrum-view.html',
                            controller:"spectraController"
                        }
                    }
                })
                .state('otherwise',{
                   url:'*path',
                   template: '<strong> Page not found </strong>'
                });


    }]);

    app.filter('safeHtml', ["$sce", function safeHtml ($sce) {
        return function (val) {
            return $sce.trustAsHtml(val);
        };
    }]);

})();
