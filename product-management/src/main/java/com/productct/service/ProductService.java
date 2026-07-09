package com.productct.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.productct.entity.Product;
import com.productct.repository.ProductRepository;

@Service
public class ProductService {
	@Autowired
	private ProductRepository repository;
	
	public List<Product> getAllProducts(){
		return repository.findAll();
	}
		
	public Product addProduct(Product product) {
	        return repository.save(product);
	    }
	
	

	public Product getProductById(int id) {
		
		return repository.findById(id).orElse(null);
	}
	
	public Product updateProduct(Product product) {
	    return repository.save(product);
	}
	
	public String deleteProduct(int id) {
	    repository.deleteById(id);
	    return "Product Deleted Successfully";
	}
	
}
