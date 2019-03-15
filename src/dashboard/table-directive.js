/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';

    var app=angular.module('dashboard');

    app.directive('detailsControl', function () {
        return{
            restrict:'C',
            link:  function (scope, element) {
                element.on("click",  function () {
                    var tr=$(this).closest('tr');
                    var tdi = $(this).find("i.fa");
                    var extraAnnot=tr.siblings();

                    if(extraAnnot.is(':visible')){
                        extraAnnot.hide();
                        tr.removeClass('shown');
                        tdi.first().removeClass('fa-minus-square');
                        tdi.first().addClass('fa-plus-square');
                    }else{
                        extraAnnot.show();
                        tr.addClass('shown');
                        tdi.first().removeClass('fa-plus-square');
                        tdi.first().addClass('fa-minus-square');
                    }
                });
            }
        }
    });

})();